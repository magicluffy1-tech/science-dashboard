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

  // ─── 화면 ───
  function showScreen(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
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
    } catch (err) {
      if (request !== cameraRequest) return;
      console.error('카메라 접근 실패:', err);
      stopCamera();
      showScreen('home');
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
    loadSource(video, video.videoWidth, video.videoHeight);
    stopCamera();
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

    const result = $('#result-canvas');
    result.width = w;
    result.height = h;
    $('#light-slider').value = 100;
    showScreen('result');
    selectGroup('all');
    selectAnimal('human');
  }

  function loadImageUrl(url, done) {
    const img = new Image();
    img.onload = () => { loadSource(img, img.naturalWidth, img.naturalHeight); done && done(); };
    img.onerror = () => { showError('이미지를 열 수 없어요. 다른 파일(JPG·PNG)을 골라 주세요.'); done && done(); };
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
    slider.value = 0; // 0 = 전체를 동물 시각으로
    slider.disabled = id === 'human';
    $('#model-note').textContent = id === 'human'
      ? '원본 사진 · 아래에서 동물을 골라 보세요'
      : `${animal.level} 모형 · 비교 막대를 밀면 선 왼쪽에 사람 시각이 보여요`;
    renderInfo(animal);
    convert();
  }

  const copy = (img) => new ImageData(new Uint8ClampedArray(img.data), img.width, img.height);

  /** 빛 조건과 동물에 맞춰 두 화면을 계산해 둠 */
  function convert() {
    if (!original) return;
    const light = lightLevel();
    humanView = VisionEngine.dim(copy(original), light);
    // 뱀의 열 감지는 주변 빛의 영향을 받지 않음
    const input = currentId === 'snake' ? copy(original)
      : VisionEngine.dim(copy(original), light, NIGHT_GAIN[currentId] || 1);
    converted = currentId === 'human' ? humanView : VisionEngine.applyVision(currentId, input, heatMap);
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
    const ctx = canvas.getContext('2d');
    ctx.putImageData(converted, 0, 0);
    const split = Math.round(canvas.width * $('#compare-slider').value / 100);
    if (currentId !== 'human' && split > 0) {
      ctx.putImageData(humanView, 0, 0, 0, 0, split, canvas.height);
      ctx.fillStyle = '#fff';
      ctx.fillRect(split - 1, 0, 3, canvas.height);
    }
  }

  function renderInfo(a) {
    const source = a.source
      ? `<p class="info-source">출처: <a href="${a.source[1]}" target="_blank" rel="noopener">${a.source[0]}</a></p>` : '';
    $('#animal-info').innerHTML = `
      <div class="info-header">
        <span class="info-emoji">${a.emoji}</span>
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
      <p class="info-desc"><strong>화면 표현 (${a.level})</strong><br>${a.model}</p>
      <p class="info-desc"><strong>생각해 보기</strong><br>${a.question}</p>
      ${source}`;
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
    ctx.font = `${size}px sans-serif`;
    const split = Number($('#compare-slider').value) > 0 && currentId !== 'human';
    ctx.fillText(`${animal.name} 시각 모형 (${animal.level})${Number($('#light-slider').value) < 100 ? ' · 어두운 조건' : ''}${split ? ' · 왼쪽 사람 / 오른쪽 동물' : ''}`,
      size / 2, src.height + size * 1.3, out.width - size);
    ctx.fillText('실제 동물이 보는 모습과 다릅니다', size / 2, src.height + size * 2.5, out.width - size);
    out.toBlob(blob => {
      if (!blob) { showError('이미지를 저장하지 못했어요.'); return; }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `animal_vision_${currentId}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }, 'image/png');
  }

  function goHome() {
    stopCamera();
    original = converted = humanView = heatMap = null;
    showScreen('home');
  }

  function init() {
    $('#animal-bar').innerHTML = ANIMALS.map(a => `
      <button class="animal-btn" data-animal="${a.id}" id="btn-animal-${a.id}"
              aria-label="${a.name}의 시각 모형 보기" aria-pressed="false"
              style="--btn-color: ${a.themeColor}; --btn-gradient: ${a.themeGradient}">
        <span class="animal-icon">${a.emoji}</span>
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
    $('#sample-flower').addEventListener('click', () => loadImageUrl('test_flower.png'));
    $('#sample-color').addEventListener('click', colorSample);
    $('#sample-mouse').addEventListener('click', mouseSample);
    $('#btn-capture').addEventListener('click', capturePhoto);
    $('#btn-flip').addEventListener('click', () => {
      facingMode = facingMode === 'environment' ? 'user' : 'environment';
      startCamera();
    });
    $('#btn-camera-back').addEventListener('click', goHome);
    $('#btn-back').addEventListener('click', goHome);
    $('#btn-download').addEventListener('click', saveImage);
    $('#btn-info-toggle').addEventListener('click', () => $('#animal-info').classList.toggle('visible'));
    $('#animal-info').addEventListener('click', (e) => {
      if (e.target.closest('.info-close')) $('#animal-info').classList.remove('visible');
    });
    $('#compare-slider').addEventListener('input', render);
    $('#light-slider').addEventListener('input', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(convert);
    });
    $('#group-bar').innerHTML = GROUPS.map(g =>
      `<button class="group-btn" data-group="${g.id}" aria-pressed="${g.id === 'all'}">${g.name}</button>`).join('');
    $('#group-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.group-btn');
      if (btn) selectGroup(btn.dataset.group);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && $('#screen-camera').classList.contains('active')) goHome();
    });

    if (new URLSearchParams(location.search).has('demo')) loadImageUrl('test_flower.png');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
