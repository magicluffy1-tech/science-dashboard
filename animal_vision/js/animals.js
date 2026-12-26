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
    model: '사람의 적록 색각 이상 모형(Machado 2009)을 빌리고 시력 값에 따라 흐리게 했습니다. 밤 막대에서 사람보다 밝게 보이는 정도는 비교용 설정값입니다.',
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
  },
  {
    id: 'cow', name: '소', nameEn: 'Cattle', emoji: '🐂',
    themeColor: '#C98B5B', themeGradient: 'linear-gradient(135deg, #A0673C, #D9A577)',
    spectrum: '청~황 중심', receptors: '원추세포 2종',
    shortDesc: '2색 시각', level: '근거 있는 근사',
    description: '소는 원추세포가 2종인 2색 시각 동물입니다. 사람처럼 빨강과 초록을 뚜렷하게 구별하기 어렵습니다.',
    model: '사람의 적록 색각 이상 모형을 빌리고 약하게 흐리게 했습니다. 흐림은 아래 시력 값으로 계산합니다.',
    question: '투우사의 천이 파란색이라면 소의 반응이 달라질까요? 천의 색과 움직임 중 무엇이 중요할까요?',
    source: ['Jacobs 외, Visual Neuroscience (1998)', 'https://www.cambridge.org/core/journals/visual-neuroscience/article/abs/photopigment-basis-for-dichromatic-color-vision-in-cows-goats-and-sheep/E270CD192AF4C864067FC49E3555743D']
  },
  {
    id: 'cat', name: '고양이', nameEn: 'Cat', emoji: '🐈',
    themeColor: '#F29E8E', themeGradient: 'linear-gradient(135deg, #E8786A, #F7B7A3)',
    spectrum: '청~황 중심', receptors: '원추세포 + 많은 막대세포',
    shortDesc: '어두운 곳에 강하고 덜 선명함', level: '단순화',
    description: '고양이는 막대세포가 많고, 망막 뒤의 반사판(휘판)이 빛을 한 번 더 보내 줘 어두운 곳에서 잘 봅니다. 대신 세밀한 것을 보는 시력은 사람보다 낮습니다. 빛이 전혀 없으면 볼 수 없습니다.',
    model: '2색 시각 근사에 시력 값에 따른 흐림을 더하고, 어두울 때 사람보다 밝게 보이도록 했습니다. 밝기 배율은 실제 측정값이 아닙니다.',
    question: '빛 막대를 "밤"으로 옮기고 사람과 비교해 보세요.',
    source: ['고양이와 사람의 어두운 곳 시각 비교 연구', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2724355']
  },
  {
    id: 'owl', name: '올빼미', nameEn: 'Owl', emoji: '🦉',
    themeColor: '#B7A98C', themeGradient: 'linear-gradient(135deg, #8D7B5C, #CBBE9F)',
    spectrum: '종마다 다름', receptors: '막대세포 위주',
    shortDesc: '적은 빛을 모으는 큰 눈', level: '단순화',
    description: '올빼미는 큰 눈과 많은 막대세포로 적은 빛을 잘 모읍니다. 눈알을 거의 움직일 수 없어 머리를 돌려 주위를 봅니다.',
    model: '야간의 막대세포 시각을 흑백으로 나타냈습니다. 올빼미에게도 원추세포가 있어 낮에 흑백으로만 본다는 뜻은 아닙니다.',
    question: '어두워지면 사람 눈에서도 색이 사라지는 까닭은 무엇일까요?'
  },
  {
    id: 'seal', name: '물범', nameEn: 'Seal', emoji: '🦭',
    themeColor: '#7FB3C8', themeGradient: 'linear-gradient(135deg, #5A8EA3, #9CCBDD)',
    spectrum: '초록빛 부근에 가장 민감', receptors: '원추세포 1종 + 막대세포',
    shortDesc: '원추세포만으로는 색 구별 불가', level: '단순화',
    description: '조사된 물범과 고래류는 파란빛 담당 원추세포가 없습니다. 원추세포가 한 종류면 그 신호만으로는 색을 비교할 수 없습니다.',
    model: '한 종류의 수용체가 받는 밝기처럼 흑백으로 나타냈습니다. 막대세포와의 상호작용이나 물속 환경은 표현하지 않습니다.',
    question: '색상판에서 서로 구별되지 않는 칸을 찾아보세요.',
    source: ['물범 색각 행동 연구, Animal Cognition', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4320766']
  },
  {
    id: 'dragonfly', name: '잠자리', nameEn: 'Dragonfly', emoji: '🪰',
    themeColor: '#7BD66F', themeGradient: 'linear-gradient(135deg, #4FB84A, #A6E58D)',
    spectrum: '자외선 포함 (종마다 다름)', receptors: '겹눈 (수많은 낱눈)',
    shortDesc: '낱눈이 모여 한 장면', level: '상상 표현',
    description: '일부 잠자리의 겹눈 하나에는 낱눈이 약 3만 개 있습니다. 낱눈마다 같은 그림이 하나씩 보이는 것이 아니라, 각 낱눈이 맡은 방향의 빛이 모여 하나의 장면이 됩니다.',
    model: '장면을 육각형 조각으로 나눠 원리를 과장해 보여줍니다. 조각 수와 크기는 실제와 다르며 색은 바꾸지 않았습니다.',
    question: '"곤충은 같은 그림을 수백 개 본다"는 말은 왜 틀렸을까요?',
    source: ['Natural History Museum, London', 'https://www.nhm.ac.uk/discover/amazing-eyes-vision-champions.html']
  }
];

/** 분류 탭과 어두운 곳에서의 밝기 배율(비교용 설정값, 측정값 아님) */
const GROUPS = [
  { id: 'all', name: '전체' },
  { id: 'color', name: '색', members: ['bee', 'butterfly', 'dog', 'cow', 'seal', 'mantis'] },
  { id: 'night', name: '밤', members: ['cat', 'owl', 'snake'] },
  { id: 'eye', name: '눈·감각', members: ['dragonfly', 'snake', 'mantis'] }
];
const NIGHT_GAIN = { cat: 5, owl: 8, dog: 2.5, cow: 2, seal: 3 };

/**
 * 시력(cycles/degree). est: true 는 문헌값이 아닌 어림 설정값.
 * 뱀·갯가재는 비교할 값을 확인하지 못해 흐림을 넣지 않고, 잠자리는 겹눈 조각 표현을 사용.
 */
const REF_CAVES = ['Caves 외 연구 소개, Duke University (2018)', 'https://today.duke.edu/2018/05/details-look-sharp-people-may-be-blurry-their-pets'];
const REF_LIST = ['동물 시력 수치 모음, Empirical Imaging', 'https://www.empiricalimaging.com/knowledge-base/list-of-animal-spatial-acuities/'];
const REF_FIELD = ['P. E. Miller, 개·고양이의 시각, VIN', 'https://vin.com/doc/?id=3844144'];
const ACUITY = {
  human: { cpd: 60, ref: REF_CAVES },
  cat: { cpd: 8.5, note: '사람의 약 1/7', ref: REF_CAVES },
  dog: { cpd: 10, est: true, note: '사람의 약 1/4~1/7, 연구마다 차이가 큼', ref: REF_CAVES },
  cow: { cpd: 2.6, note: '행동 실험(세로 줄무늬)', ref: ['Rehkämper 외(2000)를 인용한 비교 자료', 'https://www.researchgate.net/figure/Crescent-ordered-list-of-the-visual-acuity-of-different-species-We-estimated-a-mean_fig1_262598475'] },
  owl: { cpd: 11, note: '올빼미(Strix aluco), 밝은 조건', ref: REF_LIST },
  seal: { cpd: 5.6, note: '잔점박이물범, 밝은 물 밖', ref: ['Hanke·Dehnhardt, Neuroforum (2018)', 'https://www.degruyterbrill.com/document/doi/10.1515/nf-2018-A012/html'] },
  bee: { cpd: 0.5, note: '일벌', ref: REF_LIST },
  butterfly: { cpd: 0.5, note: '독나비류(Heliconius) 측정값', ref: ['Heliconius 시력 연구, PMC', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10716659/'] },
  dragonfly: { cpd: 2, note: '왕잠자리류', noBlur: true, ref: REF_LIST }
};

/** 좌우 시야(도). 값을 확인한 동물만 표시. */
const FIELD = {
  human: { deg: 180, ref: REF_FIELD },
  cat: { deg: 200, ref: REF_FIELD },
  dog: { deg: 240, note: '품종에 따라 다름', ref: REF_FIELD },
  cow: { deg: 330, note: '어림값 · 뒤쪽 몸에 가린 부분 제외' },
  dragonfly: { deg: 355, note: '거의 360° (어림값)' }
};
