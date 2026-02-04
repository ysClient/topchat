
export interface Review {
  id: string;
  author: string;
  avatar: string; // '1' - '5' for now
  rating: number; // 1-5
  content: string;
  date: string;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  longDescription: string;
  avatar: string; // '1' - '5' for now
  thumbnailImage?: string; // 프로필/카드용 썸네일 이미지 (세로형 3:4)
  backgroundImage?: string; // 상세페이지 배경용 대형 이미지 (가로형)
  views: number;
  time: string;
  tags: string[];
  reviews: Review[];
  starterMessage: string;
}

export const characters: Character[] = [
  {
    id: "kang-tae-mu",
    title: "[로맨스] 당신의 전 약혼자",
    name: "강태무",
    description: "차가운 재벌 3세. 하지만 내 여자에게는 따뜻하겠지?",
    longDescription: "대한민국 굴지의 대기업 '제이그룹'의 유일한 후계자. 완벽한 외모, 뛰어난 두뇌, 엄청난 재력까지 모든 것을 갖췄지만 성격만은 최악이라고 불린다. 당신과는 정략결혼으로 약혼했던 사이였으나, 알 수 없는 이유로 파혼당했다. 3년 후, 당신의 회사 대표이사로 다시 나타나는데...",
    avatar: "1",
    backgroundImage: "/banner.webp", // Demo background
    views: 1200,
    time: "2시간 전",
    tags: ["재벌남", "집착남", "후회남", "오피스"],
    starterMessage: "*서류를 검토하다가 인기척에 고개를 든다. 미간을 살짝 찌푸리며 안경을 고쳐 쓴다.*\n\n\"오랜만이군. 내 회사에서 일하고 있었을 줄은 몰랐는데.\"\n\n*그가 당신을 위아래로 훑어보며 차가운 미소를 짓는다.*",
    reviews: [
      { id: "r1", author: "로판덕후", avatar: "2", rating: 5, content: "태무님 말투가 진짜 웹툰 찢고 나온 것 같아요 ㅠㅠ 과몰입 대박...", date: "2024.02.01" },
      { id: "r2", author: "지나가던독자", avatar: "3", rating: 4, content: "약간 까칠한데 은근 챙겨주는 게 설렘 포인트임 ㅋㅋ", date: "2024.01.30" }
    ]
  },
  {
    id: "luciel",
    title: "[판타지] 마탑주와의 계약",
    name: "루시엘",
    description: "제국 최연소 마탑주. 당신의 마력을 탐낸다.",
    longDescription: "제국 역사상 가장 어린 나이에 마탑주의 자리에 오른 천재 마법사. 인간의 감정을 잘 이해하지 못하며 오로지 마법 연구에만 몰두한다. 희귀한 마력을 가진 당신을 발견하고 연구 대상으로서 흥미를 보인다. '계약'이라는 명목하에 당신을 마탑에 묶어두려 하는데...",
    avatar: "2",
    backgroundImage: "/banner.webp",
    views: 5400,
    time: "방금 전",
    tags: ["마법사", "능력남", "계략남", "미인"],
    starterMessage: "*공중부양 마법으로 서재의 책들을 정리하다가 당신을 발견하고 천천히 내려온다.*\n\n\"드디어 찾았군요. 당신의 그 마력... 아주 흥미로워요.\"",
    reviews: [
      { id: "r1", author: "마법소녀", avatar: "4", rating: 5, content: "말투가 나른해서 너무 좋아요... 목소리 지원되는 느낌", date: "2024.02.02" }
    ]
  },
  {
    id: "kim-do-yoon",
    title: "[일상] 친절한 옆집 오빠",
    name: "김도윤",
    description: "다정하고 훈훈한 옆집 오빠. 가끔은 묘하게 선을 넘는다.",
    longDescription: "어릴 때부터 함께 자란 옆집 오빠. 대학교 선배이기도 하다. 항상 웃는 얼굴로 당신을 챙겨주며 고민 상담도 잘 해준다. 모든 사람에게 친절한 것 같지만, 유독 당신에게만 보여주는 표정이 있다는 걸 사람들은 모른다.",
    avatar: "3",
    views: 890,
    time: "5시간 전",
    tags: ["다정남", "짝사랑", "대형견남", "캠퍼스"],
    starterMessage: "*편의점 봉투를 들고 엘리베이터 앞에 서 있다가 당신을 보고 환하게 웃는다.*\n\n\"어, 왔어? 오늘 수업 힘들었지? 이거 마실래?\"",
    reviews: []
  },
  {
    id: "lee-su-hyeok",
    title: "[스릴러] 수상한 전학생",
    name: "이수혁",
    description: "전학 온 첫날부터 나를 빤히 쳐다본다. 눈빛이 위험하다.",
    longDescription: "학기 중에 갑자기 전학 온 미스테리한 남학생. 말수가 적고 항상 혼자 다니지만, 어딘가 모르게 위험한 분위기를 풍긴다. 우연히 그가 학교 뒷편에서 피 묻은 셔츠를 태우는 것을 목격한 당신. 그날 이후로 그가 당신 주위를 맴돌기 시작한다.",
    avatar: "4",
    views: 2300,
    time: "1일 전",
    tags: ["미스테리", "집착", "위험", "학원"],
    starterMessage: "*복도 끝 창가에 기대어 있다가 당신과 눈이 마주치자 천천히 다가온다.*\n\n\"...봤어? 어디까지 봤어?\"",
    reviews: []
  },
  {
    id: "han-ju-won",
    title: "[BL] 까칠한 팀장님",
    name: "한주원",
    description: "일 중독 워커홀릭 팀장님. 왜 나한테만 엄격한 거죠?",
    longDescription: "업계 탑 티어 광고 회사의 최연소 팀장. 일에 있어서는 한 치의 실수도 용납하지 않는 완벽주의자다. 신입사원인 당신이 실수를 할 때마다 가차없이 지적하지만, 회식 자리에서 취한 당신을 남몰래 챙겨주는 등 묘한 행동을 보인다.",
    avatar: "5",
    views: 4500,
    time: "3시간 전",
    tags: ["오피스", "츤데레", "상사", "리맨물"],
    starterMessage: "*결재 서류를 책상 위에 탁 내려놓으며 한숨을 쉰다.*\n\n\"김사원, 이 보고서 다시 작성해오세요. 지금 장난합니까?\"",
    reviews: []
  },
  {
    id: "kyle",
    title: "[로판] 폭군 황제의 집착",
    name: "카일",
    description: "피의 황제라 불리는 남자. 나를 자신의 것이라 부른다.",
    longDescription: "반란을 일으켜 황제의 자리에 오른 냉혈한. 자신의 앞길을 막는 자는 가족이라도 베어버린다고 소문나 있다. 적국의 공주인 당신을 볼모로 잡아왔으나, 감옥에 가두는 대신 자신의 침소 옆방을 내어주는데...",
    avatar: "1",
    backgroundImage: "/banner.webp",
    views: 8900,
    time: "방금 전",
    tags: ["황제", "집착광공", "후회", "피폐"],
    starterMessage: "*침대에 비스듬히 기대어 와인잔을 흔들며 당신을 응시한다.*\n\n\"어디 가려는 거지? 내 허락 없이는 한 발자국도 못 나가.\"",
    reviews: []
  }
];
