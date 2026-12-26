/**
 * app.js — 카메라, 예시 장면, 분할 비교, 저장
 */
(() => {
  const MAX_DIM = 1280; // 휴대폰에서 변환이 너무 느려지지 않는 크기
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  let stream = null;
  let cameraRequest = 0;
  let facingMode = 'environment';
  let original = null;   // ImageData
  let converted = null;  // 현재 동물의 변환 결과 (캐시)
  let heatMap = null;    // 예시 장면의 온도 지도
  let currentId = 'human';
  let errorTimer = null;
  let humanView = null; // 현재 빛 조건에서 사람이 보는 화면
  let frame = 0;
  let pairMode = false;  // 직접 고른 두 사진 비교
  let liveId = 'human';
  let liveFrame = 0;
  let navSeq = 0;        // 화면을 옮기면 증가. 늦게 도착한 사진을 버리는 데 사용
  let small = null;      // 밝기 조절 중에 쓰는 작은 사본 { image, heat }
  const HFOV = 65;       // 카메라 긴 변의 화각을 65°로 가정

  // ─── 화면 ───
  function showScreen(id) {
    navSeq++;
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
    if (id !== 'camera') cancelAnimationFrame(liveFrame);
    if (id !== 'home' && !(history.state && history.state.av)) history.pushState({ av: 1 }, ''); // 휴대폰 뒤로 단추로 첫 화면에 돌아오도록
    $('#animal-info').classList.remove('visible');
  }

  function showError(message) {
    const el = $('#error-message');
    el.textContent = message;
    el.style.display = 'block';
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => { el.style.display = 'none'; }, 5000);
  }

  // ─── 카메라 ───
  function stopCamera() {
    cameraRequest++; // 아직 대기 중인 요청은 무효 처리
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null;
    $('#camera-video').srcObject = null;
  }

  async function startCamera() {
    navSeq++;
    stopCamera();
    const request = cameraRequest;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showError('이 브라우저에서는 카메라를 쓸 수 없어요. 갤러리나 예시를 이용해 주세요.');
      return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      if (request !== cameraRequest) { s.getTracks().forEach(t => t.stop()); return; }
      stream = s;
      const video = $('#camera-video');
      video.srcObject = s;
      await video.play();
      if (request !== cameraRequest) return;
      $('#btn-flip .btn-label').textContent = facingMode === 'environment' ? '전면' : '후면';
      showScreen('camera');
      cancelAnimationFrame(liveFrame);
      liveLoop();
    } catch (err) {
      if (request !== cameraRequest) return;
      console.error('카메라 접근 실패:', err);
      stopCamera();
      showScreen(original ? 'result' : 'home'); // 보던 사진이 있으면 유지
      showError('카메라에 접근할 수 없어요. 브라우저 권한을 확인해 주세요.');
    }
  }

  function capturePhoto() {
    const video = $('#camera-video');
    if (!video.videoWidth) return;
    const flash = $('#shutter-flash');
    flash.classList.remove('flash');
    void flash.offsetWidth;
    flash.classList.add('flash');
    if (navigator.vibrate) navigator.vibrate(50);
    const chosen = liveId;
    loadSource(video, video.videoWidth, video.videoHeight);
    selectAnimal(chosen);
  }

  // ─── 이미지 불러오기 ───
  function loadSource(source, width, height, heat = null) {
    const scale = Math.min(1, MAX_DIM / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    const canvas = $('#process-canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff'; // 투명 PNG가 검게 변하지 않도록
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(source, 0, 0, w, h);
    original = ctx.getImageData(0, 0, w, h);
    heatMap = heat;
    small = null;
    stopCamera(); // 화면을 그린 뒤에는 카메라를 끔
    setPairMode(false);
    $('#error-message').style.display = 'none'; // 앞서 뜬 안내는 지움

    $('#light-slider').value = 100;
    drawThumbs();
    showScreen('result');
    selectGroup('all');
    selectAnimal('human');
  }

  /** 동물 하나의 변환 (색 + 시력 흐림). 실시간과 사진에서 함께 사용 */
  function simulate(id, img, heat, sharp) {
    const out = VisionEngine.applyVision(id, img, heat);
    const a = ACUITY[id];
    if (sharp && a && id !== 'human' && !a.noBlur) {
      VisionEngine.acuityBlur(out, a.cpd, Math.max(out.width, out.height) / HFOV);
    }
    return out;
  }

  // ─── 실시간 보기 ───
  function liveLoop() {
    const video = $('#camera-video');
    const canvas = $('#live-canvas');
    if (liveId !== 'human' && video.videoWidth) {
      const scale = Math.min(1, 420 / Math.max(video.videoWidth, video.videoHeight));
      const w = Math.round(video.videoWidth * scale), h = Math.round(video.videoHeight * scale);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(video, 0, 0, w, h);
      ctx.putImageData(simulate(liveId, ctx.getImageData(0, 0, w, h), null, $('#sharp-toggle').checked), 0, 0);
      canvas.hidden = false;
    } else {
      canvas.hidden = true;
    }
    liveFrame = requestAnimationFrame(liveLoop);
  }

  // ─── 두 사진 비교 (자외선·열화상 등 직접 찍은 자료) ───
  function setPairMode(on) {
    pairMode = on;
    $('#screen-result').classList.toggle('pair', on);
    $('#compare-left').textContent = on ? '둘째만' : '동물만';
    $('#compare-right').textContent = on ? '첫째만' : '사람만';
  }

  const readImage = (file) => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });

  async function comparePair() {
    const first = $('#pair-a').files[0], second = $('#pair-b').files[0];
    if (!first || !second) { showError('사진 두 장을 모두 골라 주세요.'); return; }
    const seq = ++navSeq;
    try {
      const [a, b] = await Promise.all([readImage(first), readImage(second)]);
      if (seq !== navSeq) return;
      loadSource(a, a.naturalWidth, a.naturalHeight);
      const c = document.createElement('canvas');
      c.width = original.width; c.height = original.height;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); // 투명한 그림이 검게 변하지 않도록
      const s = Math.max(c.width / b.naturalWidth, c.height / b.naturalHeight);
      ctx.drawImage(b, (c.width - b.naturalWidth * s) / 2, (c.height - b.naturalHeight * s) / 2,
        b.naturalWidth * s, b.naturalHeight * s);
      setPairMode(true);
      humanView = original;
      converted = ctx.getImageData(0, 0, c.width, c.height);
      const slider = $('#compare-slider');
      slider.disabled = false;
      slider.value = 50;
      $('#model-note').textContent = '직접 고른 사진 비교 · 선 왼쪽은 첫째, 오른쪽은 둘째 사진';
      $('#animal-info').innerHTML = '<p class="info-desc">같은 위치에서 찍은 두 사진을 겹쳐 비교합니다. 위치가 다르면 경계가 어긋납니다.</p>';
      render();
    } catch (err) {
      showError('사진을 열 수 없어요. JPG나 PNG를 골라 주세요.');
    }
  }

  // ─── 거리와 시력 실험 ───
  /** 실제 가로 0.5m인 판을 d미터에서 볼 때의 선명도를 확대해 보여줌 */
  function drawLab() {
    const id = $('#lab-animal').value;
    const d = 0.2 * Math.pow(300, $('#lab-distance').value / 100); // 0.2 ~ 60 m (사람은 약 43 m에서 가장 가는 줄무늬가 뭉개짐)
    const size = 400;
    const chart = document.createElement('canvas');
    chart.width = chart.height = size;
    const x = chart.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#fff'; x.fillRect(0, 0, size, size);
    x.fillStyle = '#000';
    x.font = 'bold 150px sans-serif';
    x.textAlign = 'center';
    x.fillText('E F P', 200, 150);
    [40, 20, 10, 5].forEach((w, row) => {
      for (let px = 40; px < 360; px += w * 2) x.fillRect(px, 180 + row * 52, w, 40);
    });
    const ppd = size / (2 * Math.atan(0.25 / d) * 180 / Math.PI);
    [['lab-human', 'human'], ['lab-other', id]].forEach(([target, who]) => {
      const img = x.getImageData(0, 0, size, size);
      VisionEngine.acuityBlur(img, ACUITY[who].cpd, ppd);
      const c = $(`#${target}`);
      c.width = c.height = size;
      c.getContext('2d').putImageData(img, 0, 0);
    });
    const animal = ANIMALS.find(a => a.id === id);
    $('#lab-meters').textContent = d < 1 ? `${Math.round(d * 100)} cm` : `${d < 10 ? d.toFixed(1) : Math.round(d)} m`;
    $('#lab-name').textContent = `${animal.name} ${ACUITY[id].cpd} cpd${ACUITY[id].est ? ' (어림)' : ''}`;
  }

  /** 좌우 시야를 위에서 본 그림 */
  function fieldSvg(id) {
    const f = FIELD[id];
    if (!f) return '';
    const rad = f.deg / 2 * Math.PI / 180;
    const x = 60 + 50 * Math.sin(rad), y = 60 - 50 * Math.cos(rad);
    return `<div class="field"><svg viewBox="0 0 120 120" role="img" aria-label="좌우 시야 약 ${f.deg}도">
        <circle cx="60" cy="60" r="50" fill="#33334a"/>
        <path d="M60 60 L${120 - x} ${y} A50 50 0 ${f.deg > 180 ? 1 : 0} 1 ${x} ${y} Z" fill="var(--active-color)" opacity="0.75"/>
        <circle cx="60" cy="60" r="9" fill="#fff"/><path d="M60 45 l-5 8 h10 z" fill="#fff"/>
      </svg><p><strong>좌우 시야 약 ${f.deg}°</strong><br>위에서 본 모습, 위쪽이 앞<br>${f.note || ''}</p></div>`;
  }

  function loadImageUrl(url, done) {
    const img = new Image();
    const seq = ++navSeq;
    img.onload = () => {
      if (seq === navSeq) loadSource(img, img.naturalWidth, img.naturalHeight);
      done && done();
    };
    img.onerror = () => {
      if (seq === navSeq) showError('이미지를 열 수 없어요. 다른 파일(JPG·PNG)을 골라 주세요.');
      done && done();
    };
    img.src = url;
  }

  function handleFileSelect(event) {
    const file = event.target.files[0];
    event.target.value = ''; // 같은 파일을 다시 고를 수 있도록
    if (!file) return;
    const url = URL.createObjectURL(file);
    loadImageUrl(url, () => URL.revokeObjectURL(url));
  }

  // ─── 예시 장면 ───
  function colorSample() {
    const c = document.createElement('canvas');
    c.width = 900; c.height = 900;
    const x = c.getContext('2d');
    x.fillStyle = '#808080';
    x.fillRect(0, 0, 900, 900);
    for (let i = 0; i < 900; i++) {
      x.fillStyle = `hsl(${i * 0.4}, 100%, 50%)`;
      x.fillRect(i, 40, 1, 160);
    }
    ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff', '#808080', '#000000']
      .forEach((color, i) => {
        x.fillStyle = color;
        x.fillRect(60 + (i % 3) * 280, 260 + Math.floor(i / 3) * 200, 220, 160);
      });
    loadSource(c, 900, 900);
  }

  /** 어두운 풀숲의 쥐: 눈에는 잘 안 보이지만 온도 지도에서는 따뜻함 */
  function mouseSample() {
    const W = 900, H = 675;
    const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
    const view = make(), temp = make();
    const v = view.getContext('2d'), t = temp.getContext('2d');
    const mouse = (ctx, color) => {
      ctx.fillStyle = ctx.strokeStyle = color;
      ctx.beginPath(); ctx.ellipse(560, 480, 80, 45, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(640, 465, 36, 28, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(630, 432, 17, 0, 7); ctx.fill();
      ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(485, 490); ctx.quadraticCurveTo(410, 530, 350, 495); ctx.stroke();
    };
    v.fillStyle = '#070a12'; v.fillRect(0, 0, W, H);
    t.fillStyle = 'rgb(55,55,55)'; t.fillRect(0, 0, W, H);
    v.fillStyle = '#c9cdb8'; v.beginPath(); v.arc(150, 120, 45, 0, 7); v.fill(); // 달: 밝지만 열원으로 두지 않음
    v.fillStyle = '#0d1220';
    mouse(v, '#0d1220');
    for (let i = 0; i < 260; i++) { // 풀 (고정된 배치)
      const px = (i * 137) % W, len = 60 + (i * 53) % 120;
      v.strokeStyle = i % 2 ? '#0c1a12' : '#101f16';
      v.lineWidth = 3;
      v.beginPath(); v.moveTo(px, H); v.lineTo(px + (i % 7) * 6 - 18, H - len); v.stroke();
    }
    mouse(t, 'rgb(225,225,225)');
    const td = t.getImageData(0, 0, W, H).data;
    const heat = new Float32Array(W * H);
    for (let i = 0; i < heat.length; i++) heat[i] = td[i * 4] / 255;
    loadSource(view, W, H, heat);
  }

  // ─── 변환·비교 ───
  function selectAnimal(id) {
    const animal = ANIMALS.find(a => a.id === id);
    if (!animal || !original) return;
    currentId = id;
    $$('.animal-btn').forEach(b => {
      const on = b.dataset.animal === id;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    document.documentElement.style.setProperty('--active-color', animal.themeColor);
    document.documentElement.style.setProperty('--active-gradient', animal.themeGradient);

    const slider = $('#compare-slider');
    slider.value = 50; // 반은 사람, 반은 동물
    slider.disabled = id === 'human';
    $('#model-note').textContent = id === 'human'
      ? '원본 사진 · 아래에서 동물을 골라 보세요'
      : `${animal.level} 모형 · 선을 좌우로 끌어 비교하세요`;
    // 고른 동물이 목록 밖에 있으면 보이는 곳으로
    const bar = $('#animal-bar'), at = $(`#btn-animal-${id}`).getBoundingClientRect(), box = bar.getBoundingClientRect();
    if (at.left < box.left || at.right > box.right) bar.scrollLeft += at.left - box.left - (box.width - at.width) / 2;
    renderInfo(animal);
    convert();
  }

  const copy = (img) => new ImageData(new Uint8ClampedArray(img.data), img.width, img.height);

  /** 작은 사본 (온도 지도 포함) */
  function makeSmall(side = 420) {
    const k = Math.min(1, side / Math.max(original.width, original.height));
    const w = Math.max(1, Math.round(original.width * k)), h = Math.max(1, Math.round(original.height * k));
    const image = new ImageData(w, h);
    const heat = heatMap && new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = Math.floor(y / k) * original.width + Math.floor(x / k);
        image.data.set(original.data.subarray(p * 4, p * 4 + 4), (y * w + x) * 4);
        if (heat) heat[y * w + x] = heatMap[p];
      }
    }
    return { image, heat };
  }

  /** 빛 조건과 동물에 맞춰 두 화면을 계산. preview는 막대를 움직이는 동안의 빠른 계산 */
  function convert(preview = false) {
    if (!original || pairMode) return;
    if (preview && !small) small = makeSmall();
    const source = preview ? small.image : original;
    const heat = preview ? small.heat : heatMap;
    const light = lightLevel();
    humanView = VisionEngine.dim(copy(source), light);
    // 뱀의 열 감지는 주변 빛의 영향을 받지 않음
    const input = currentId === 'snake' ? copy(source)
      : VisionEngine.dim(copy(source), light, NIGHT_GAIN[currentId] || 1);
    converted = currentId === 'human' ? humanView
      : simulate(currentId, input, heat, $('#sharp-toggle').checked);
    render();
  }

  /** 막대 100 = 낮(1.0), 0 = 밤(0.02) */
  const lightLevel = () => Math.pow(0.02, 1 - $('#light-slider').value / 100);

  function selectGroup(id) {
    const group = GROUPS.find(g => g.id === id);
    $$('.group-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.group === id));
    $$('.animal-btn').forEach(b => {
      b.hidden = !!group.members && b.dataset.animal !== 'human' && !group.members.includes(b.dataset.animal);
    });
  }

  /** 경계선 왼쪽은 사람, 오른쪽은 동물 */
  function render() {
    if (!converted) return;
    const canvas = $('#result-canvas');
    if (canvas.width !== converted.width || canvas.height !== converted.height) {
      canvas.width = converted.width;
      canvas.height = converted.height;
    }
    const ctx = canvas.getContext('2d');
    ctx.putImageData(converted, 0, 0);
    const split = Math.round(canvas.width * $('#compare-slider').value / 100);
    const comparing = pairMode || currentId !== 'human';
    if (comparing && split > 0) ctx.putImageData(humanView, 0, 0, 0, 0, split, canvas.height);
    $('#split').hidden = !comparing;
    if (comparing) {
      $('#cap-left').textContent = pairMode ? '첫째' : '사람';
      $('#cap-right').textContent = pairMode ? '둘째' : ANIMALS.find(a => a.id === currentId).name;
      placeSplit();
    }
  }

  const refLink = (label, item) => (item && item.ref
    ? `<p class="info-source">${label}: <a href="${item.ref[1]}" target="_blank" rel="noopener">${item.ref[0]}</a></p>` : '');

  function renderInfo(a) {
    const source = a.source
      ? `<p class="info-source">출처: <a href="${a.source[1]}" target="_blank" rel="noopener">${a.source[0]}</a></p>` : '';
    $('#animal-info').innerHTML = `
      <div class="info-header">
        <div class="info-title">
          <h3>${a.name} <span class="info-en">${a.nameEn}</span></h3>
          <p class="info-short">${a.shortDesc}</p>
        </div>
        <button class="info-close" aria-label="정보 닫기">✕</button>
      </div>
      <div class="info-details">
        <div class="info-stat"><span class="stat-label">감지 범위</span><span class="stat-value">${a.spectrum}</span></div>
        <div class="info-stat"><span class="stat-label">감각기</span><span class="stat-value">${a.receptors}</span></div>
      </div>
      <p class="info-desc">${a.description}</p>
      ${ACUITY[a.id] ? `<p class="info-desc"><strong>시력 ${ACUITY[a.id].cpd} cpd${ACUITY[a.id].est ? ' (어림)' : ''}</strong> · 사람 약 60 cpd${ACUITY[a.id].note ? '<br>' + ACUITY[a.id].note : ''}</p>` : ''}
      ${fieldSvg(a.id)}
      <p class="info-desc"><strong>화면 표현 (${a.level})</strong><br>${a.model}</p>
      <p class="info-desc"><strong>생각해 보기</strong><br>${a.question}</p>
      ${source}
      ${refLink('시력 수치 출처', ACUITY[a.id])}
      ${refLink('시야 수치 출처', FIELD[a.id])}`;
  }

  /** 화면에서 사진이 실제로 놓인 자리 (object-fit: contain) */
  function photoBox() {
    const area = $('.result-image-area').getBoundingClientRect(), c = $('#result-canvas');
    const k = Math.min(area.width / c.width, area.height / c.height);
    return { area, left: (area.width - c.width * k) / 2, top: (area.height - c.height * k) / 2, width: c.width * k, height: c.height * k };
  }
  function placeSplit() {
    const b = photoBox(), el = $('#split'), at = $('#compare-slider').value;
    Object.assign(el.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` });
    el.style.setProperty('--x', `${at}%`);
    $('#cap-left').style.opacity = at < 12 ? 0 : 1;
    $('#cap-right').style.opacity = at > 88 ? 0 : 1;
  }
  function dragSplit(e) {
    if ($('#compare-slider').disabled || (e.type === 'pointermove' && !e.buttons)) return;
    const b = photoBox();
    $('#compare-slider').value = (e.clientX - b.area.left - b.left) / b.width * 100;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  }

  /** 지금 보이는 화면에 동물 이름과 안내 문구를 붙여 저장 */
  function saveImage() {
    if (!original) return;
    const src = $('#result-canvas');
    const animal = ANIMALS.find(a => a.id === currentId);
    const size = Math.max(14, Math.round(src.width / 36));
    const out = document.createElement('canvas');
    out.width = src.width;
    out.height = src.height + size * 3;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#12121A';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, 0, 0);
    ctx.fillStyle = '#fff';
    const at = Number($('#compare-slider').value);
    if ((pairMode || currentId !== 'human') && at > 0 && at < 100) ctx.fillRect(Math.round(src.width * at / 100) - 1, 0, 3, src.height);
    ctx.font = `${size}px sans-serif`;
    const split = Number($('#compare-slider').value) > 0 && currentId !== 'human';
    const lines = pairMode ? ['직접 고른 두 사진 비교', '왼쪽 첫째 / 오른쪽 둘째']
      : null;
    ctx.fillText(lines ? lines[0] : `${animal.name} 시각 모형 (${animal.level})${Number($('#light-slider').value) < 100 ? ' · 어두운 조건' : ''}${split ? ' · 왼쪽 사람 / 오른쪽 동물' : ''}`,
      size / 2, src.height + size * 1.3, out.width - size);
    ctx.fillText(lines ? lines[1] : '실제 동물이 보는 모습과 다릅니다', size / 2, src.height + size * 2.5, out.width - size);
    out.toBlob(blob => {
      if (!blob) { showError('이미지를 저장하지 못했어요.'); return; }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `animal_vision_${pairMode ? 'pair' : currentId}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000); // 아이폰은 저장이 늦게 시작될 수 있음
    }, 'image/png');
  }

  /** 첫 화면: 꽃밭 한 장을 벽 가득 걸고 칸마다 다른 동물의 시각으로 */
  function drawWall() {
    const wall = $('#wall');
    const last = ANIMALS.length - 1;
    wall.innerHTML = ANIMALS.map((a, i) => `<button data-animal="${a.id}" style="--at:${(i + 0.5) / ANIMALS.length}">
        <canvas></canvas><span><strong>${a.name}</strong><small>${a.shortDesc}</small></span></button>`).join('');
    new ResizeObserver(() => wall.style.setProperty('--wall', `${wall.scrollWidth}px`)).observe(wall);
    wall.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn) loadImageUrl('test_flower.jpg', () => selectAnimal(btn.dataset.animal));
    });
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 1024; c.height = 520; // 해바라기와 라벤더가 함께 보이는 부분
      const ctx = c.getContext('2d', { willReadFrequently: true });
      const k = img.naturalWidth / 1024;
      ctx.drawImage(img, 0, 230 * k, 1024 * k, 520 * k, 0, 0, 1024, 520);
      const base = ctx.getImageData(0, 0, 1024, 520);
      const next = (i) => { // 한 칸씩 그려 화면이 멈추지 않게
        const btn = wall.children[i], out = btn.firstElementChild;
        out.width = 1024; out.height = 520;
        out.getContext('2d').putImageData(simulate(ANIMALS[i].id, copy(base), null, true), 0, 0);
        btn.classList.add('lit');
        if (i < last) setTimeout(next, 30, i + 1);
      };
      next(0);
    };
    img.src = 'test_flower.jpg';
  }

  /** 동물 목록의 작은 미리보기: 지금 사진을 각 동물의 시각으로 */
  function drawThumbs() {
    const { image, heat } = makeSmall(110);
    ANIMALS.forEach(a => {
      const c = $(`#btn-animal-${a.id} canvas`);
      c.width = image.width; c.height = image.height;
      c.getContext('2d').putImageData(simulate(a.id, copy(image), heat, true), 0, 0);
    });
  }

  let skipPop = false;
  function goHome() {
    stopCamera();
    original = converted = humanView = heatMap = null;
    showScreen('home');
    if (history.state && history.state.av) { skipPop = true; history.back(); }
  }

  /** 카메라를 닫을 때: 보던 사진이 있으면 그 사진으로 */
  function leaveCamera() {
    if (!original) return goHome();
    stopCamera();
    showScreen('result');
  }

  /** 휴대폰의 뒤로 단추: 설명 → 사진 → 첫 화면 순서로 */
  function onPop() {
    if (skipPop) { skipPop = false; return; }
    if ($('#animal-info').classList.contains('visible')) {
      $('#animal-info').classList.remove('visible');
      history.pushState({ av: 1 }, '');
    } else if ($('#screen-camera').classList.contains('active')) leaveCamera();
    else if (!$('#screen-home').classList.contains('active')) goHome();
  }

  function init() {
    $('#animal-bar').innerHTML = ANIMALS.map(a => `
      <button class="animal-btn" data-animal="${a.id}" id="btn-animal-${a.id}"
              aria-label="${a.name}의 시각 모형 보기" aria-pressed="false"
              style="--btn-color: ${a.themeColor}; --btn-gradient: ${a.themeGradient}">
        <canvas class="animal-thumb"></canvas>
        <span class="animal-name">${a.name}</span>
      </button>`).join('');
    $('#animal-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.animal-btn');
      if (btn) selectAnimal(btn.dataset.animal);
    });

    $('#btn-camera').addEventListener('click', startCamera);
    $('#btn-retake').addEventListener('click', startCamera);
    $('#btn-gallery').addEventListener('click', () => $('#file-input').click());
    $('#file-input').addEventListener('change', handleFileSelect);
    $('#sample-flower').addEventListener('click', () => loadImageUrl('test_flower.jpg'));
    $('#sample-color').addEventListener('click', colorSample);
    $('#sample-mouse').addEventListener('click', mouseSample);
    $('#btn-capture').addEventListener('click', capturePhoto);
    $('#btn-flip').addEventListener('click', () => {
      facingMode = facingMode === 'environment' ? 'user' : 'environment';
      startCamera();
    });
    $('#btn-camera-back').addEventListener('click', leaveCamera);
    window.addEventListener('popstate', onPop);
    $('#btn-back').addEventListener('click', goHome);
    $('#btn-download').addEventListener('click', saveImage);
    $('#btn-info-toggle').addEventListener('click', () => $('#animal-info').classList.toggle('visible'));
    $('#animal-info').addEventListener('click', (e) => {
      if (e.target.closest('.info-close')) $('#animal-info').classList.remove('visible');
    });
    $('#compare-slider').addEventListener('input', render);
    $('.result-image-area').addEventListener('pointerdown', (e) => { e.currentTarget.setPointerCapture(e.pointerId); dragSplit(e); });
    $('.result-image-area').addEventListener('pointermove', dragSplit);
    new ResizeObserver(() => { if (original && converted) placeSplit(); }).observe($('.result-image-area'));
    const chips = ANIMALS.map(a => `<button class="live-btn" data-animal="${a.id}" aria-pressed="${a.id === 'human'}">${a.name}</button>`).join('');
    $('#live-bar').innerHTML = chips;
    $('#live-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.live-btn');
      if (!btn) return;
      liveId = btn.dataset.animal;
      $$('.live-btn').forEach(b => b.setAttribute('aria-pressed', b === btn));
    });
    $('#sharp-toggle').addEventListener('change', () => convert());
    $('#btn-lab').addEventListener('click', () => { showScreen('lab'); drawLab(); });
    $('#lab-animal').innerHTML = ANIMALS.filter(a => a.id !== 'human' && ACUITY[a.id])
      .map(a => `<option value="${a.id}">${a.name}</option>`).join('');
    $('#lab-animal').value = 'cow';
    $('#lab-animal').addEventListener('change', drawLab);
    $('#lab-distance').addEventListener('input', drawLab);
    $('#btn-real').addEventListener('click', () => {
      $$('#screen-real img').forEach(img => {
        if (img.naturalWidth) return;
        const note = img.parentElement.querySelector('.img-error');
        note.hidden = true;
        img.hidden = false;
        img.onerror = () => { img.hidden = true; note.hidden = false; };
        img.src = img.dataset.src;
      });
      showScreen('real');
    });
    $('#btn-pair').addEventListener('click', comparePair);
    $$('.btn-home').forEach(b => b.addEventListener('click', goHome));
    $('#light-slider').addEventListener('input', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => convert(true));
    });
    $('#light-slider').addEventListener('change', () => {
      cancelAnimationFrame(frame);
      convert();
    });
    $('#group-bar').innerHTML = GROUPS.map(g =>
      `<button class="group-btn" data-group="${g.id}" aria-pressed="${g.id === 'all'}">${g.name}</button>`).join('');
    $('#group-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.group-btn');
      if (btn) selectGroup(btn.dataset.group);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && $('#screen-camera').classList.contains('active')) leaveCamera();
    });

    drawWall();
    if (new URLSearchParams(location.search).has('demo')) loadImageUrl('test_flower.jpg');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
