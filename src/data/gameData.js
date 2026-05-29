// src/data/gameData.js

export const STAGES = [
  { min: 0,   max: 50,  name: '씨앗',     emoji: '🌱', desc: '작은 씨앗 단계예요. 첫 걸음을 내딛었어요!' },
  { min: 51,  max: 120, name: '새싹',     emoji: '🌿', desc: '새싹이 나왔어요! 말씀의 물을 먹고 자라나요.' },
  { min: 121, max: 220, name: '작은 나무', emoji: '🪴', desc: '작은 나무가 됐어요! 뿌리가 깊어지고 있어요.' },
  { min: 221, max: 350, name: '큰 나무',   emoji: '🌲', desc: '큰 나무로 성장했어요! 그늘을 만들 수 있어요.' },
  { min: 351, max: 500, name: '열매',     emoji: '🍎', desc: '열매를 맺었어요! 풍성한 결실의 단계예요.' },
  { min: 501, max: 700, name: '아기',     emoji: '👶', desc: '캐릭터의 아기 모습이 나타났어요! 놀라워요!' },
  { min: 701, max: 9999, name: '완성',     emoji: '⭐', desc: '완전한 캐릭터로 성장 완료! 영적 챔피언!' },
];

export const CHARACTER_INFO = {
  ko: { name: '코 (Ko)', type: '병아리', desc: '따뜻하고 사랑스러워요.\n기도를 좋아하는 병아리 친구', color: 'linear-gradient(135deg, #fef9c3, #fde68a)' },
  muni: { name: '뮤니 (Muni)', type: '여우', desc: '차분하고 지혜로워요.\n말씀을 사랑하는 여우 친구', color: 'linear-gradient(135deg, #fed7aa, #fb923c)' },
  tas: { name: '타스 (Tas)', type: '곰', desc: '활발하고 에너지 넘쳐요.\n찬양을 사랑하는 곰 친구', color: 'linear-gradient(135deg, #e7e5e4, #a8a29e)' }
};

export const STICKERS = [
  { emoji: '✝️', unlockStage: 0 }, { emoji: '🙏', unlockStage: 0 }, { emoji: '❤️', unlockStage: 0 },
  { emoji: '📖', unlockStage: 1 }, { emoji: '🕊️', unlockStage: 1 }, { emoji: '⭐', unlockStage: 1 },
  { emoji: '🌟', unlockStage: 2 }, { emoji: '🎵', unlockStage: 2 }, { emoji: '🌈', unlockStage: 2 },
];

export const WALLPAPERS = {
  default: 'linear-gradient(135deg, #fce7f3 0%, #e0f2fe 50%, #dcfce7 100%)',
  warmYellow: '#fef3c7',
  mintRoom: '#dcfce7',
  nightRoom: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
};

export const ESCAPE_QUESTIONS = [
  { q: '예수님이 세례를 받으신 강은?', opts: ['갈릴리', '요단강', '유프라테스', '나일강'], ans: 1, verse: '마태복음 3:13' },
  { q: '다윗이 골리앗을 물리칠 때 사용한 것은?', opts: ['칼', '창', '물매돌', '활'], ans: 2, verse: '사무엘상 17:49' },
  { q: '모세가 받은 십계명은 몇 개?', opts: ['5개', '8개', '10개', '12개'], ans: 2, verse: '출애굽기 20장' }
];

export const BALANCE_TOPICS = [
  {
    id: 1,
    question: "넌크리스천 이성과의 연애, 어디까지 가능?",
    optA: "가치관 차이로 절대 불가! 무조건 크리스천만!",
    optB: "나의 신앙을 존중해주고 배려해주면 연애는 가능!",
    votesA: 42, votesB: 58,
    defaultComments: [
      { nick: "기도하는 병아리", text: "솔직히 나중에 결혼까지 생각하면 처음부터 크리스천 만나는 게 마음 편해요 ㅠㅠ" },
      { nick: "큐티하는 순장", text: "신앙을 존중해준다고 해도 깊은 가치관을 나눌 때 외로움이 생기더라고요." }
    ]
  }
];