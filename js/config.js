// 청첩장 내용은 이 파일만 수정하면 됩니다.
// 아래 이름, 연락처, 장소, 계좌는 모두 예시입니다.
const WEDDING = {
  // 예식 일시 (24시간제)
  date: "2027-04-17",
  time: "13:00",

  groom: {
    name: "김민준",
    parents: "김철수 · 이영희",
    relation: "아들",
  },

  bride: {
    name: "이서연",
    parents: "이정호 · 박미경",
    relation: "딸",
  },

  greeting: {
    title: "두 사람이 하나로 이어집니다",
    text: `서로 다른 길을 걸어온 저희가
이제 한 길을 함께 걸으려 합니다.

푸른 실과 붉은 실이 만나
단단한 매듭을 이루듯
서로의 손을 놓지 않고 살겠습니다.

그 첫걸음에 함께하시어
축복해 주시면 감사하겠습니다.`,
  },

  venue: {
    name: "예시웨딩홀",
    hall: "3층 그랜드홀",
    address: "서울특별시 중구 세종대로 110",
  },

  transport: [
    { type: "지하철", text: "1·2호선 시청역 5번 출구에서 도보 5분" },
    { type: "버스", text: "시청 정류장 하차" },
    { type: "주차", text: "건물 지하 주차장 2시간 무료" },
  ],

  contacts: [
    { role: "신랑", name: "김민준", phone: "010-0000-0000" },
    { role: "신부", name: "이서연", phone: "010-0000-0000" },
  ],

  accounts: [
    {
      title: "신랑 측 계좌번호",
      list: [
        { role: "신랑", name: "김민준", bank: "예시은행", number: "000-0000-0000" },
        { role: "아버지", name: "김철수", bank: "예시은행", number: "000-0000-0000" },
      ],
    },
    {
      title: "신부 측 계좌번호",
      list: [
        { role: "신부", name: "이서연", bank: "예시은행", number: "000-0000-0000" },
        { role: "아버지", name: "이정호", bank: "예시은행", number: "000-0000-0000" },
      ],
    },
  ],

  // 사진을 넣으려면 images 폴더를 만들고 경로를 적어주세요.
  // 예: photos: ["images/1.jpg", "images/2.jpg"]
  photos: [],
};
