export type VideoFormat = 'long' | 'short';

export type ProjectCategory =
  | '다큐·브이로그'
  | '모션·AI'
  | '단편영화'
  | '단편·공모전'
  | '뮤직비디오·컷편집'
  | '티저·모션'
  | '브랜딩·홍보'
  | '인물·정보';

export interface PortfolioProject {
  id: string;
  orderLabel: string;
  format: VideoFormat;
  title: string;
  originalReference: string;
  category: ProjectCategory;
  period: string;
  award?: string;
  summary: string;
  role: string;
  tools: string[];
  youtubeUrl: string;
  /**
   * 9:16 숏폼 등 유튜브 자동 썸네일 비율이 어색할 때
   * '/assets/thumb.jpg' 같은 로컬/직접 지정 이미지 경로를 입력하면 우선 표시됩니다.
   */
  customThumbnail?: string;
  featured?: boolean;
  planningIntent: string;
  productionNotes: string[];
}

export interface PortfolioProfile {
  name: string;
  englishName: string;
  portfolioTitle: string;
  headline: string;
  oneLiner: string;
  aboutIntro: string;
  email: string;
  channelUrl: string;
  channelLabel: string;
  capabilities: {
    title: string;
    detail: string;
  }[];
  summaryMetrics: {
    label: string;
    value: string;
  }[];
}

/**
 * ============================================================================
 * [포트폴리오 기본 프로필 설정]
 * 이름, 소개 문구, 연락처, 핵심 역량을 이곳에서 손쉽게 수정할 수 있습니다.
 * ============================================================================
 */
export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: '김다희',
  englishName: 'Dahee Kim',
  portfolioTitle: '김다희 — Video Portfolio',
  headline: '이야기의 호흡과 리듬을 설계하는 영상 포트폴리오',
  oneLiner:
    '단편영화·브이로그 롱폼부터 모바일 최적화 숏폼 캠페인, AI 모션 인트로까지 매체와 포맷에 맞는 영상 언어를 만듭니다.',
  aboutIntro:
    '주제의 본질을 해치지 않으면서도 시청자가 끝까지 몰입할 수 있는 편집 호흡을 고민합니다. Premiere Pro·After Effects 기반의 롱폼·모션 작업부터 CapCut을 활용한 속도감 있는 세로형 숏폼 콘텐츠까지, 포맷별 문법에 맞춘 기획과 편집을 수행합니다.',
  email: 'dhkim2369@gmail.com',
  channelUrl: 'https://www.youtube.com/watch?v=_E2jCiV65tE',
  channelLabel: 'YouTube 대표 작업물 바로가기',
  capabilities: [
    {
      title: '영상 연출 · 롱폼·단편 편집',
      detail: '단편영화와 브이로그의 서사 호흡을 살리는 구성 설계 및 Premiere Pro 정밀 편집',
    },
    {
      title: '모바일 숏폼 · 캠페인 콘텐츠',
      detail: '초반 3초 후킹과 자막 리듬을 극대화한 세로형(9:16) 브랜딩·정보성 숏츠 제작',
    },
    {
      title: '모션 그래픽 · 리듬 컷편집',
      detail: 'After Effects 타이포·트랜지션과 비트 기반 컷 매칭을 활용한 티저 및 뮤직비디오 편집',
    },
    {
      title: 'AI · 모션 비주얼 워크플로우',
      detail: '생성형 AI 툴을 활용한 인트로 시퀀스 기획 및 비주얼 연출',
    },
  ],
  summaryMetrics: [
    { label: '수록 작업물', value: '11 Projects' },
    { label: '포맷 구성', value: '롱폼 5 · 숏폼 6' },
    { label: '주요 성과', value: '국제단편 최우수상 외' },
    { label: '핵심 툴', value: 'PR · AE · AI · PS · CapCut' },
  ],
};

/**
 * ============================================================================
 * [PROJECTS 데이터 배열]
 * 유튜브 링크(watch, youtu.be, shorts 모두 가능), 제목, 역할, 기획 의도, 작업 노트를
 * 아래 형식에 맞춰 자유롭게 수정하거나 새 항목을 추가해 주세요.
 * format: 'long' (16:9 가로형) | 'short' (9:16 세로형)
 * customThumbnail: 썸네일 직접 지정 시 경로 입력 (선택 사항)
 * featured: true 로 지정한 작품이 상단 대표 영상 영역에 표시됩니다.
 * ============================================================================
 */
export const PROJECTS: PortfolioProject[] = [
  // ── 16:9 롱폼 / 가로형 작업물 (01 ~ 05) ───────────────────────────────────
  {
    id: 'mirim-longform',
    orderLabel: '01',
    format: 'long',
    title: '01. 미림극장 브이로그',
    originalReference: '미림극장롱폼_최종수정본',
    category: '다큐·브이로그',
    period: '2025 · 16:9 롱폼',
    summary: '오랜 시간을 품은 미림극장의 공간성과 현장 방문 이야기를 안정적인 호흡으로 담아낸 브이로그입니다.',
    role: '기획 · 연출 · 롱폼 편집',
    tools: ['Premiere Pro'],
    youtubeUrl: 'https://youtu.be/_E2jCiV65tE',
    featured: true,
    planningIntent:
      '단순한 공간 방문 기록을 넘어 극장이 지닌 역사적 온기와 현장의 분위기를 시청자가 함께 경험하듯 전달하고자 했습니다. 롱폼 브이로그의 호흡을 살려 장면 전환을 서두르지 않고, 공간의 여백과 이야기가 자연스럽게 이어지도록 구성했습니다.',
    productionNotes: [
      '초반 도입부에서 극장의 상징적 이미지를 배치해 시청자의 시선을 고정하고 주제를 명확히 제시',
      '현장 발화와 인서트 컷 사이의 사운드 브릿지를 다듬어 롱폼에서도 지루함 없는 흐름 유지',
      '전체 자막 톤을 절제된 스타일로 통일해 영상 본연의 색감과 현장 분위기가 돋보이도록 정리',
    ],
  },
  {
    id: 'mirim-intro-ai',
    orderLabel: '02',
    format: 'long',
    title: '02. 미림극장 오프닝 인트로 애니메이션',
    originalReference: '미림극장 인트로 애니메이션 _ 마누스 ai',
    category: '모션·AI',
    period: '2025 · 16:9 인트로',
    summary: '생성형 AI 워크플로우를 활용해 본편의 무드를 압축적으로 여는 타이틀 인트로 애니메이션입니다.',
    role: '비주얼 기획 · AI 연출',
    tools: ['Manus AI'],
    youtubeUrl: 'https://youtu.be/ebFp7Tpuuh4',
    planningIntent:
      '본편 영상에 들어가기 전, 미림극장 특유의 클래식하면서도 정갈한 정체성을 짧은 시간 안에 각인시키기 위해 기획했습니다. Manus AI의 시각적 생성 역량을 활용해 극장의 공간적 무드를 함축한 오프닝 시퀀스를 구현했습니다.',
    productionNotes: [
      'Manus AI를 활용해 극장 아카이브 무드에 맞는 키 비주얼과 움직임 시퀀스 설계',
      '장면 전환 흐름이 끊기지 않도록 프롬프트 단계에서 화면 구도와 톤앤매너 일관성 유지',
      '오프닝 사운드와 타이틀 등장 호흡을 맞춰 본편 진입 전 몰입감 확보',
    ],
  },
  {
    id: 'short-film-longform',
    orderLabel: '03',
    format: 'long',
    title: '03. 단편영화 프로젝트',
    originalReference: '롱폼단편영화 김다희 프리미어프로',
    category: '단편영화',
    period: '2025 · 16:9 단편영화',
    award: '품부카르 독립영화제 국제단편 최우수상',
    summary:
      '인물의 감정선과 장면 간 여백을 정교한 컷 호흡으로 조율해 품부카르 독립영화제 국제단편 최우수상을 수상한 단편영화입니다.',
    role: '연출 · 내러티브 편집',
    tools: ['Premiere Pro'],
    youtubeUrl: 'https://youtu.be/3s7G40BGhLQ',
    planningIntent:
      '대사와 행동 이면의 감정 흐름이 끊기지 않도록 샷의 길이와 리액션 컷 타이밍에 집중했습니다. 관객이 인물의 심리에 자연스럽게 이입할 수 있는 시선 연결과 공간감 유지에 주안점을 두었으며, 품부카르 독립영화제에서 국제단편 최우수상을 수상했습니다.',
    productionNotes: [
      '장면 전환 전후의 앰비언스 사운드를 자연스럽게 겹쳐(J/L-cut) 극적 몰입감 유지',
      '인물의 감정 고조 구간에 맞춰 컷 간격을 점진적으로 조율하는 템포 설계',
      '품부카르 독립영화제 국제단편 최우수상 수상작 — 전체 러닝타임 호흡 및 톤 일관성 정밀 보정',
    ],
  },
  {
    id: '29sec-film-festival',
    orderLabel: '04',
    format: 'long',
    title: '04. 29초영화제 출품작',
    originalReference: '롱폼29초영화제 김다희 프리미어프로',
    category: '단편·공모전',
    period: '2025 · 16:9 공모전',
    summary: '제한된 러닝타임 안에 기승전결과 핵심 메시지를 밀도 있게 압축해 낸 내러티브 편집 작업입니다.',
    role: '연출 · 구성 · 편집',
    tools: ['Premiere Pro'],
    youtubeUrl: 'https://youtu.be/t1SIRjw7aBw',
    planningIntent:
      '짧은 시간 안에 관객의 공감을 이끌어내야 하는 29초영화제 포맷 특성상, 불필요한 설명 컷을 과감히 덜어내고 표정·동작·사운드만으로 상황의 맥락이 즉시 읽히도록 구성했습니다.',
    productionNotes: [
      '도입 3초 내 상황 인지가 가능하도록 핵심 샷을 전면에 배치하고 군더더기 없는 컷 연결 적용',
      '후반부 메시지 전달 순간에 맞춰 호흡을 한 템포 늦추는 완급 조절로 여운 확보',
      '효과음과 배경음 밸런스를 정교화해 짧은 러닝타임의 밀도 보강',
    ],
  },
  {
    id: 'cortis-redred-fmv',
    orderLabel: '05',
    format: 'long',
    title: '05. 코르티스 〈REDRED〉 팬 뮤직비디오',
    originalReference: '코르티스_REDRED_팬뮤비컷편집',
    category: '뮤직비디오·컷편집',
    period: '2025 · 16:9 뮤직비디오',
    summary: '곡의 비트와 에너지 변화에 맞춰 화면 전환과 동선을 정밀하게 맞춘 팬 뮤직비디오 컷편집입니다.',
    role: '컨셉 구성 · 리듬 컷편집',
    tools: ['Premiere Pro'],
    youtubeUrl: 'https://youtu.be/JKFNByW-CH0',
    planningIntent:
      '기존 롱폼·내러티브 작업과 다른 결로, 음악의 타격감과 빠른 템포를 시각적으로 극대화하는 편집 역량을 보여주고자 했습니다. 컷의 속도감뿐만 아니라 직전 컷과 다음 컷의 움직임 방향(매치 컷)을 연결해 쾌감을 높였습니다.',
    productionNotes: [
      '드럼 비트와 보컬 포인트에 맞춰 컷 포인트를 마킹하고 구간별 템포 변주 설계',
      '인물 시선과 카메라 무빙 방향이 이어지는 컷 매칭으로 빠른 전환 속에서도 시선 흐름 유지',
      '후렴구 클라이맥스 구간에서 컷 밀도를 단계적으로 높여 곡의 에너지를 시각적으로 고조',
    ],
  },

  // ── 9:16 숏폼 / 세로형 작업물 (06 ~ 11) ──────────────────────────────────
  {
    id: 'all-of-us-are-dead-teaser',
    orderLabel: '06',
    format: 'short',
    title: '06. 〈지금 우리 학교는〉 모션 티저',
    originalReference: '지금우리학교는 티저  프리미어프로 애프터이펙트',
    category: '티저·모션',
    period: '2025 · 9:16 숏폼 티저',
    summary: '세로형 화면 비율에 맞춰 긴박한 사운드와 모션 타이포그래피를 결합한 숏폼 티저 영상입니다.',
    role: '티저 구성 · 모션 그래픽 · 컷편집',
    tools: ['Premiere Pro', 'After Effects'],
    youtubeUrl: 'https://youtube.com/shorts/fArcnJjU7W0',
    planningIntent:
      '모바일 세로 스크롤 환경에서 단 몇 초 만에 장르적 긴장감을 전달하기 위해 기획했습니다. Premiere Pro의 속도감 있는 컷편집 위에 After Effects의 강렬한 타이틀 모션과 화면 글리치·트랜지션을 더해 티저 특유의 임팩트를 극대화했습니다.',
    productionNotes: [
      'After Effects로 작품 분위기에 맞춘 키네틱 타이포 및 긴장감 있는 트랜지션 제작',
      '세로형(9:16) 뷰포트 중앙에 핵심 피사체와 타이틀이 집중되도록 화면 구도 재배치',
      '고조되는 효과음과 비트 드롭 지점에 맞춰 화면 암전 및 타이틀 컷 배치',
    ],
  },
  {
    id: 'mirim-shorts',
    orderLabel: '07',
    format: 'short',
    title: '07. 미림극장 숏폼 하이라이트',
    originalReference: '숏폼미림극장 김다희 캡컷',
    category: '브랜딩·홍보',
    period: '2025 · 9:16 숏폼',
    summary: '미림극장의 핵심 매력을 모바일 숏폼 문법에 맞게 압축해 구성한 홍보 쇼츠입니다.',
    role: '숏폼 구성 · 자막 · 편집',
    tools: ['CapCut'],
    youtubeUrl: 'https://youtube.com/shorts/3PYANFe2Dak',
    planningIntent:
      '같은 공간 소재라도 롱폼과 숏폼의 문법은 다르다는 점에 착안해, 극장의 공간 포인트를 짧은 호흡으로 재구성했습니다. 시청 이탈이 잦은 초반 구간에 직관적인 후킹 카피와 경쾌한 템포를 배치했습니다.',
    productionNotes: [
      '시각적 임팩트가 높은 컷을 선별해 9:16 세로 프레이밍으로 리프레이밍',
      '모바일 화면에서 가독성이 높은 자막 위치(세이프 존)와 크기 규칙 적용',
      'CapCut 템포 이펙트와 컷 리듬을 활용해 짧은 시간 내 공간의 매력 요약 전달',
    ],
  },
  {
    id: 'wangga-tanghulu-award',
    orderLabel: '08',
    format: 'short',
    title: '08. 왕가탕후루 숏폼 캠페인 (3등 수상)',
    originalReference: '숏폼왕가탕후루 김다희 캡컷(3등)',
    category: '브랜딩·홍보',
    period: '2025 · 9:16 수상작',
    award: '왕가탕후루 숏폼 캠페인 3등 수상',
    summary: '브랜드 제품의 식감과 비주얼 매력을 트렌디한 숏폼 호흡으로 풀어내 3등을 수상한 캠페인 영상입니다.',
    role: '기획 · 촬영 · 숏폼 편집',
    tools: ['CapCut'],
    youtubeUrl: 'https://youtube.com/shorts/z6Zv062SGzc',
    planningIntent:
      '시청자의 시각과 청각(ASMR·트렌드 사운드)을 동시에 자극해 제품 호감도와 구매 욕구를 직관적으로 끌어올리는 데 초점을 맞췄습니다. 브랜드 톤에 맞는 밝은 색감과 빠른 장면 전환으로 완주율을 높였습니다.',
    productionNotes: [
      '첫 1~2초 내 시선을 끄는 클로즈업 인서트 컷과 직관적인 후킹 문구 배치',
      '사운드 비트에 맞춘 컷 전환과 시각 효과로 숏폼 알고리즘에 최적화된 리듬 구현',
      '브랜드 핵심 키워드가 각인되도록 자막 강조 컬러와 타이밍 정밀 조정 (캠페인 3등 수상)',
    ],
  },
  {
    id: 'transitu-shorts',
    orderLabel: '09',
    format: 'short',
    title: '09. 트란시투 숏폼 콘텐츠',
    originalReference: '숏폼트란시투 김다희 캡컷',
    category: '브랜딩·홍보',
    period: '2025 · 9:16 숏폼',
    summary: '명확한 메시지 전달과 세로형 화면 구성의 안정감을 중심으로 편집한 브랜딩 숏폼 작업입니다.',
    role: '구성 · 자막 디자인 · 편집',
    tools: ['CapCut'],
    youtubeUrl: 'https://youtube.com/shorts/zAdZvt7kI6g',
    planningIntent:
      '정보와 브랜드 무드가 한 화면에서 충돌하지 않도록 시각적 위계를 정리했습니다. 불필요한 효과를 줄이고 핵심 카피가 자연스럽게 읽히는 컷 구성을 지향했습니다.',
    productionNotes: [
      '장면 전환마다 시선 이동을 최소화하는 중앙 정렬 프레임 및 자막 레이아웃 설계',
      '배경음의 톤과 어울리는 속도감 조절로 부담 없이 끝까지 시청되는 흐름 구성',
      '핵심 포인트를 짚어주는 타이밍 자막으로 무음 시청 환경에서도 내용 전달력 확보',
    ],
  },
  {
    id: 'wangga-tanghulu-2nd',
    orderLabel: '10',
    format: 'short',
    title: '10. 왕가탕후루 숏폼 캠페인 2차',
    originalReference: '숏폼왕가탕후루2차 캡컷',
    category: '브랜딩·홍보',
    period: '2025 · 9:16 숏폼',
    summary: '1차 캠페인 이후 추가로 제작을 진행한 왕가탕후루 2차 숏폼 콘텐츠입니다.',
    role: '기획 · 숏폼 편집',
    tools: ['CapCut'],
    youtubeUrl: 'https://youtube.com/shorts/DytX5EfpT3Q',
    planningIntent:
      '1차 캠페인 진행 이후 추가 제작으로 이어진 2차 프로젝트로, 새로운 컷 구성과 리듬 변주를 통해 브랜드의 또 다른 비주얼 매력을 전달하고자 기획했습니다.',
    productionNotes: [
      '1차 작업과 겹치지 않는 새로운 전개 구성으로 추가 숏폼 콘텐츠 기획 및 제작',
      '제품 디테일 샷과 텍스트 리듬을 조화롭게 배치해 짧은 러닝타임 내 집중도 유지',
      '모바일 세로형 뷰포트에 맞춘 자막 가독성 및 컷 템포 정리',
    ],
  },
  {
    id: 'attorney-kang-shorts',
    orderLabel: '11',
    format: 'short',
    title: '11. 강석룡 변호사 법률 정보 숏츠',
    originalReference: '숏폼강석룡변호사쇼츠 김다희 프리미어프로',
    category: '인물·정보',
    period: '2025 · 9:16 정보성 숏츠',
    summary: '전문가의 발화에서 핵심 쟁점만 발췌해 신뢰감 있고 가독성 높게 구성한 정보성 토크 숏츠입니다.',
    role: '내용 요약 · 컷편집 · 자막 설계',
    tools: ['Premiere Pro'],
    youtubeUrl: 'https://youtube.com/shorts/ijOa4NgHHFw',
    planningIntent:
      '자칫 딱딱하거나 길어질 수 있는 법률 설명을 대중이 바로 이해할 수 있도록 핵심 질문-답변 구조로 재편집했습니다. 발화자의 신뢰감을 해치지 않는 선에서 호흡 공백(무음 구간)을 촘촘하게 제거하고 키워드 자막을 설계했습니다.',
    productionNotes: [
      '질문과 핵심 결론을 앞단에 배치하는 두괄식 구성으로 정보 전달 속도 향상',
      '발화 사이 숨 고르기 구간을 정밀하게 커팅해(Jump-cut) 탄탄한 말하기 리듬 형성',
      '핵심 법률 키워드는 크고 선명한 강조 자막으로 분리해 모바일 가독성 극대화',
    ],
  },
];
