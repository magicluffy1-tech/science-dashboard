/**
 * vision.js — 동물 시각 "모형" 변환
 * 일반 카메라 사진(RGB)에는 자외선·적외선·편광 정보가 없으므로
 * 여기의 변환은 실제 동물의 시각이 아니라 이해를 돕는 모형입니다.
 * 원칙: 무채색(흰·회·검)에는 원본에 없는 색이나 무늬를 만들지 않습니다.
 */
const VisionEngine = (() => {
  const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));

  // sRGB ↔ 선형 RGB
  const LIN = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const c = i / 255;
    LIN[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  // 화소마다 거듭제곱을 계산하면 느려서 미리 만든 표를 사용
  const SRGB = new Uint8Array(16385);
  for (let i = 0; i <= 16384; i++) {
    const c = i / 16384;
    SRGB[i] = Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
  }
  const toSrgb = (c) => SRGB[c <= 0 ? 0 : c >= 1 ? 16384 : (c * 16384 + 0.5) | 0];

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    if (!d) return [0, 0, l];
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h / 6, s, l];
  }

  function hslToRgb(h, s, l) {
    if (!s) return [l * 255, l * 255, l * 255];
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t + 1) % 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }

  function mapPixels(img, fn) {
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const c = fn(d[i], d[i + 1], d[i + 2], i / 4);
      d[i] = clamp(c[0]); d[i + 1] = clamp(c[1]); d[i + 2] = clamp(c[2]);
    }
    return img;
  }

  /** 가로·세로 1회씩의 상자 흐림 */
  function boxBlur(img, radius) {
    const { data, width: w, height: h } = img;
    const tmp = new Uint8ClampedArray(data);
    const pass = (src, dst, lines, len, lineStep, step) => {
      for (let n = 0; n < lines; n++) {
        const start = n * lineStep;
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          for (let k = -radius; k <= radius; k++) sum += src[start + Math.min(len - 1, Math.max(0, k)) * step + c];
          for (let x = 0; x < len; x++) {
            dst[start + x * step + c] = sum / (2 * radius + 1);
            sum += src[start + Math.min(len - 1, x + radius + 1) * step + c]
                 - src[start + Math.max(0, x - radius) * step + c];
          }
        }
      }
    };
    pass(data, tmp, h, w, w * 4, 4);
    pass(tmp, data, w, h, 4, w * 4);
    return img;
  }

  /** 작은 σ용 가로·세로 가우시안 흐림 */
  function gaussBlur(img, sigma) {
    const { data, width: w, height: h } = img;
    const r = Math.ceil(sigma * 3);
    const kernel = [];
    for (let k = -r; k <= r; k++) kernel.push(Math.exp(-k * k / (2 * sigma * sigma)));
    const total = kernel.reduce((s, v) => s + v, 0);
    const tmp = new Uint8ClampedArray(data);
    const pass = (src, dst, dx, dy) => {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let R = 0, G = 0, B = 0;
          for (let k = -r; k <= r; k++) {
            const j = (Math.min(h - 1, Math.max(0, y + k * dy)) * w + Math.min(w - 1, Math.max(0, x + k * dx))) * 4;
            const q = kernel[k + r];
            R += src[j] * q; G += src[j + 1] * q; B += src[j + 2] * q;
          }
          const i = (y * w + x) * 4;
          dst[i] = R / total; dst[i + 1] = G / total; dst[i + 2] = B / total;
        }
      }
    };
    pass(data, tmp, 1, 0);
    pass(tmp, data, 0, 1);
    return img;
  }

  /**
   * 시력(cpd)에 맞춘 흐림. ppd = 이미지에서 시야 1도에 해당하는 픽셀 수.
   * cpd의 줄무늬 대비가 약 2%로 떨어지는 가우시안(σ = 0.445/cpd 도). 큰 σ는 상자 흐림 3회로 근사.
   */
  /** 큰 흐림은 f배 줄인 그림에서 계산하고 다시 키움. 결과는 거의 같고 훨씬 빠름 */
  function blurReduced(img, sigma, f) {
    const { data, width: w, height: h } = img;
    const sw = Math.ceil(w / f), sh = Math.ceil(h / f);
    const small = new ImageData(sw, sh), sd = small.data;
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        let r = 0, g = 0, b = 0, n = 0;
        for (let v = y * f; v < Math.min(h, y * f + f); v++) {
          for (let u = x * f; u < Math.min(w, x * f + f); u++) {
            const i = (v * w + u) * 4;
            r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
          }
        }
        const j = (y * sw + x) * 4;
        sd[j] = r / n; sd[j + 1] = g / n; sd[j + 2] = b / n; sd[j + 3] = 255;
      }
    }
    // 줄이고 키우면서 생기는 흐림(분산 f²/4)만큼 덜 흐리게
    const radius = Math.min(Math.round((Math.sqrt(1 + 4 * (sigma * sigma / (f * f) - 0.25)) - 1) / 2), Math.floor(Math.min(sw, sh) / 3));
    for (let i = 0; radius > 0 && i < 3; i++) boxBlur(small, radius);
    for (let y = 0; y < h; y++) {
      const fy = Math.min(sh - 1, Math.max(0, (y + 0.5) / f - 0.5)), y0 = fy | 0, y1 = Math.min(sh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < w; x++) {
        const fx = Math.min(sw - 1, Math.max(0, (x + 0.5) / f - 0.5)), x0 = fx | 0, x1 = Math.min(sw - 1, x0 + 1), tx = fx - x0;
        const a = (y0 * sw + x0) * 4, b = (y0 * sw + x1) * 4, c = (y1 * sw + x0) * 4, d = (y1 * sw + x1) * 4, i = (y * w + x) * 4;
        for (let k = 0; k < 3; k++) {
          const top = sd[a + k] + (sd[b + k] - sd[a + k]) * tx, low = sd[c + k] + (sd[d + k] - sd[c + k]) * tx;
          data[i + k] = top + (low - top) * ty;
        }
      }
    }
    return img;
  }

  function acuityBlur(img, cpd, ppd) {
    if (!cpd) return img;
    const sigma = 0.445 / cpd * ppd;
    if (sigma < 0.3) return img;              // 픽셀보다 훨씬 작은 흐림
    if (sigma < 2) return gaussBlur(img, sigma); // 작은 흐림은 반올림 없이 직접 계산
    const f = Math.floor(sigma / 3);
    if (f >= 2) return blurReduced(img, sigma, f);
    const radius = Math.min(Math.round((Math.sqrt(1 + 4 * sigma * sigma) - 1) / 2),
      Math.floor(Math.min(img.width, img.height) / 3));
    for (let i = 0; radius > 0 && i < 3; i++) boxBlur(img, radius);
    return img;
  }

  /** 선형 RGB에 가중치를 주어 흑백으로 */
  const mono = (img, wr, wg, wb) => mapPixels(img, (r, g, b) => {
    const v = toSrgb(wr * LIN[r] + wg * LIN[g] + wb * LIN[b]);
    return [v, v, v];
  });

  /**
   * 주변 빛 줄이기. light(0~1)는 장면의 밝기, gain은 눈의 밝기 배율.
   * 어두울수록 색이 옅어집니다. 비교용 모형이며 측정값이 아닙니다.
   */
  function dim(img, light, gain = 1) {
    if (light >= 1) return img;
    const exposure = Math.min(1, light * gain);
    const color = Math.min(1, exposure / 0.4);
    return mapPixels(img, (r, g, b) => {
      const R = LIN[r], G = LIN[g], B = LIN[b];
      const y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
      const s = (1 - color) * y;
      return [toSrgb((s + R * color) * exposure), toSrgb((s + G * color) * exposure), toSrgb((s + B * color) * exposure)];
    });
  }

  /** 잠자리: 육각형 칸마다 한 가지 색 (겹눈 원리의 과장) */
  function applyDragonflyVision(img) {
    const { data, width: w, height: h } = img;
    const size = Math.max(4, Math.max(w, h) / 110);
    const rowH = size * Math.sqrt(3) / 2;
    const src = new Uint8ClampedArray(data);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const row = Math.round(y / rowH);
        let best = Infinity, bx = 0, by = 0;
        for (let k = row - 1; k <= row + 1; k++) {
          const shift = (k & 1) * size / 2;
          const cx = Math.round((x - shift) / size) * size + shift, cy = k * rowH;
          const d = (x - cx) ** 2 + (y - cy) ** 2;
          if (d < best) { best = d; bx = cx; by = cy; }
        }
        const j = (Math.min(h - 1, Math.max(0, Math.round(by))) * w + Math.min(w - 1, Math.max(0, Math.round(bx)))) * 4;
        const shade = Math.sqrt(best) > size * 0.47 ? 0.6 : 1;
        const i = (y * w + x) * 4;
        data[i] = src[j] * shade; data[i + 1] = src[j + 1] * shade; data[i + 2] = src[j + 2] * shade;
      }
    }
    return img;
  }

  /** 개·소·고양이: Machado 외(2009) 제2색각 행렬(선형 RGB). 사람 색각 모형을 빌린 근사 */
  function dichromat(img) {
    return mapPixels(img, (r, g, b) => {
      const R = LIN[r], G = LIN[g], B = LIN[b];
      return [
        toSrgb(0.367322 * R + 0.860646 * G - 0.227968 * B),
        toSrgb(0.280085 * R + 0.672501 * G + 0.047413 * B),
        toSrgb(-0.011820 * R + 0.042940 * G + 0.968881 * B)
      ];
    });
  }

  /** 벌: 빨강 정보를 버리고 초록·파랑만 사용 (자외선은 사진에 없어 표현하지 않음) */
  function applyBeeVision(img) {
    return mapPixels(img, (r, g, b) => [g, g, b]);
  }

  const THERMAL = [[0, 0, 40], [60, 0, 140], [190, 30, 100], [250, 120, 0], [255, 220, 40], [255, 255, 230]];
  function thermal(t) {
    const x = Math.min(0.9999, Math.max(0, t)) * (THERMAL.length - 1);
    const i = Math.floor(x), f = x - i;
    return THERMAL[i].map((v, k) => v + (THERMAL[i + 1][k] - v) * f);
  }

  /**
   * 뱀: 가상 열화상. 예시 장면은 지정한 온도 지도(heat, 0~1)를 사용하고,
   * 일반 사진은 "밝을수록 따뜻하다"고 가정합니다(실제 온도가 아님).
   */
  function applySnakeVision(img, heat) {
    return mapPixels(img, (r, g, b, p) =>
      thermal(heat ? heat[p] : (r * 0.299 + g * 0.587 + b * 0.114) / 255));
  }

  /** 나비: 상상 표현. 채도를 높이고 파랑을 보라 쪽으로 이동 */
  function applyButterflyVision(img) {
    return mapPixels(img, (r, g, b) => {
      let [h, s, l] = rgbToHsl(r, g, b);
      // 파랑(약 240°)을 중심으로 부드럽게 보라 쪽으로 (경계에서 색이 튀지 않게)
      const dist = Math.abs(h - 0.64);
      if (dist < 0.14) h += 0.08 * (1 - dist / 0.14);
      return hslToRgb(h, Math.min(1, s * 1.5), l);
    });
  }

  /** 갯가재: 색상을 12개 칸 중 하나로 "알아보는" 가설을 단순화 */
  function applyMantisVision(img) {
    return mapPixels(img, (r, g, b) => {
      const [h, s, l] = rgbToHsl(r, g, b);
      if (Math.max(r, g, b) - Math.min(r, g, b) < 24) return [r, g, b];
      return hslToRgb((Math.round(h * 12) % 12) / 12, s, l);
    });
  }

  const FILTERS = {
    human: (img) => img,
    bee: applyBeeVision,
    snake: applySnakeVision,
    butterfly: applyButterflyVision,
    dog: dichromat,
    mantis: applyMantisVision,
    cow: dichromat,
    cat: dichromat,
    owl: (img) => mono(img, 0.05, 0.65, 0.30),
    seal: (img) => mono(img, 0.20, 0.72, 0.08),
    dragonfly: applyDragonflyVision
  };

  return {
    dim,
    acuityBlur,
    applyVision(animalId, imageData, heat) {
      return (FILTERS[animalId] || FILTERS.human)(imageData, heat);
    }
  };
})();
