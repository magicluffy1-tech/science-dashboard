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
  const toSrgb = (c) => {
    c = c < 0 ? 0 : c > 1 ? 1 : c;
    return Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
  };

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
      const [r, g, b] = fn(d[i], d[i + 1], d[i + 2], i / 4);
      d[i] = clamp(r); d[i + 1] = clamp(g); d[i + 2] = clamp(b);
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

  /** 개: Machado 외(2009) 제2색각 행렬(선형 RGB) + 약한 흐림. 사람 색각 모형을 빌린 근사 */
  function applyDogVision(img) {
    mapPixels(img, (r, g, b) => {
      const R = LIN[r], G = LIN[g], B = LIN[b];
      return [
        toSrgb(0.367322 * R + 0.860646 * G - 0.227968 * B),
        toSrgb(0.280085 * R + 0.672501 * G + 0.047413 * B),
        toSrgb(-0.011820 * R + 0.042940 * G + 0.968881 * B)
      ];
    });
    const radius = Math.round(Math.max(img.width, img.height) / 500);
    return radius > 0 ? boxBlur(img, radius) : img;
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
    dog: applyDogVision,
    mantis: applyMantisVision
  };

  return {
    applyVision(animalId, imageData, heat) {
      return (FILTERS[animalId] || FILTERS.human)(imageData, heat);
    }
  };
})();
