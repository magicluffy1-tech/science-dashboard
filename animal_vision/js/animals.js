/**
 * animals.js — 동물 시각 데이터
 * level: 화면 표현이 어느 정도 근거를 갖는지 (동물 설명의 사실 여부와는 별개)
 */
const ANIMALS = [
  {
    id: 'human', name: '사람', nameEn: 'Human', emoji: '👁️',
    themeColor: '#6C9BF2', themeGradient: 'linear-gradient(135deg, #6C9BF2, #A78BFA)',
    spectrum: '약 380–700 nm', receptors: '원추세포 3종',
    shortDesc: '3색 시각', level: '원본 사진',
    description: '사람은 세 종류의 원추세포가 받아들인 신호를 비교해 색을 구별합니다.',
    model: '변환 없이 원본을 보여줍니다.',
    question: '이 사진에서 빨강·초록·파랑 물체를 하나씩 찾아보세요.'
  },
  {
    id: 'bee', name: '벌', nameEn: 'Honeybee', emoji: '🐝',
    themeColor: '#F5C542', themeGradient: 'linear-gradient(135deg, #F5C542, #E6A817)',
    spectrum: '약 300–650 nm', receptors: '3종 (자외선·청·녹)',
    shortDesc: '자외선을 보고 빨강에는 둔감', level: '단순화',
    description: '꿀벌은 자외선을 볼 수 있고 빨간빛에는 둔감합니다. 어떤 꽃에는 사람 눈에 보이지 않는 자외선 무늬(꿀 안내선)가 있습니다.',
    model: '빨강 정보를 버리고 초록·파랑만으로 그렸습니다. 일반 사진에는 자외선 정보가 없어 꿀 안내선은 나타나지 않습니다.',
    question: '빨간 물체와 검은 물체가 얼마나 비슷해졌나요?'
  },
  {
    id: 'snake', name: '뱀', nameEn: 'Pit viper', emoji: '🐍',
    themeColor: '#FF7A3D', themeGradient: 'linear-gradient(135deg, #FF4444, #FF8800)',
    spectrum: '적외선(열복사)', receptors: '피트 기관',
    shortDesc: '눈과 별도로 열을 감지', level: '상상 표현',
    description: '살무사류는 눈과 콧구멍 사이의 피트 기관으로 따뜻한 물체가 내는 적외선을 감지합니다. 눈으로 보는 상과 열 정보를 함께 사용합니다.',
    model: '일반 사진은 "밝을수록 따뜻하다"고 가정한 가짜 열화상입니다. 흰 종이가 뜨겁게 보여도 실제 온도가 아닙니다. "밤의 쥐" 예시만 장면에 정해 둔 온도를 사용합니다.',
    question: '"밤의 쥐" 예시에서 눈으로는 잘 안 보이는 것이 무엇인가요?',
    source: ['Gracheva 외, Nature (2010)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2855400']
  },
  {
    id: 'butterfly', name: '나비', nameEn: 'Butterfly', emoji: '🦋',
    themeColor: '#C084FC', themeGradient: 'linear-gradient(135deg, #C084FC, #F472B6)',
    spectrum: '자외선~빨강 (종마다 다름)', receptors: '종마다 다름',
    shortDesc: '종에 따라 매우 다양한 수용체', level: '상상 표현',
    description: '나비의 광수용체 수는 종마다 다릅니다. 청띠제비나비의 눈에서는 15종이 발견되었지만, 색을 볼 때 모두를 쓰는 것은 아닌 것으로 추정됩니다.',
    model: '채도를 높이고 파랑을 보라 쪽으로 옮긴 상상 표현입니다. 화면으로는 사람이 못 보는 색을 보여줄 수 없습니다.',
    question: '수용체가 많으면 반드시 색을 더 잘 구별할까요?',
    source: ['Chen 외, Front. Ecol. Evol. (2016)', 'https://www.frontiersin.org/articles/10.3389/fevo.2016.00018/full']
  },
  {
    id: 'dog', name: '개', nameEn: 'Dog', emoji: '🐕',
    themeColor: '#D4A843', themeGradient: 'linear-gradient(135deg, #8B6914, #C4A24E)',
    spectrum: '청~황 중심', receptors: '원추세포 2종 (약 429·555 nm)',
    shortDesc: '2색 시각', level: '근거 있는 근사',
    description: '개는 원추세포가 2종이어서 사람이 초록·노랑·빨강으로 구별하는 색들을 잘 구별하지 못합니다. 세밀한 것을 보는 시력은 사람보다 낮습니다.',
    model: '사람의 적록 색각 이상 모형(Machado 2009)을 빌리고 약하게 흐리게 했습니다. 흐림 정도는 대략적인 값이며 야간 시력은 표현하지 않습니다.',
    question: '빨간 공을 초록 잔디에 던지면 개가 찾기 쉬울까요?',
    source: ['Neitz 외, Visual Neuroscience (1989)', 'https://doi.org/10.1017/S0952523800004430']
  },
  {
    id: 'mantis', name: '갯가재', nameEn: 'Mantis shrimp', emoji: '🦐',
    themeColor: '#00D4AA', themeGradient: 'linear-gradient(135deg, #00D4AA, #00B4D8)',
    spectrum: '약 300–720 nm', receptors: '색 채널 12종 + 편광 감지',
    shortDesc: '채널은 많지만 색 구별은 서툼', level: '상상 표현',
    description: '일부 갯가재는 색 채널이 12종이지만, 실험에서 비슷한 색을 구별하는 능력은 사람보다 낮았습니다. 채널을 서로 비교하기보다 색을 빠르게 알아보는 방식으로 추정됩니다.',
    model: '색상을 12칸 중 하나로 묶어 "비슷한 색은 같게 알아본다"는 가설을 단순하게 나타냈습니다. 자외선과 편광은 표현하지 않습니다.',
    question: '비슷한 두 색이 같은 색으로 묶인 곳을 찾아보세요.',
    source: ['Thoen 외, Science (2014)', 'https://research-information.bris.ac.uk/en/publications/a-different-form-of-color-vision-in-mantis-shrimp/']
  }
];
