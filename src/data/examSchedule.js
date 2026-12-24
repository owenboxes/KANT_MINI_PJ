// 자격증별 2027년 "첫 단계 시험"(필기 또는 1차) 일정. 홈의 "다가오는 일정" 카드에 씁니다. (2026-12-23 조사)
// 처음 준비하는 사람은 필기(1차)부터 봐야 해서 실기(2차) 일정은 넣지 않았습니다.
// 한 줄 = [접수 시작, 접수 마감, 시험 시작, 시험 마지막 날, 합격 발표]. 모르는 값은 null, 하루짜리 시험은 시작과 마지막 날이 같음.
// 2027년 날짜를 못 찾은 자격증은 넣지 않고, 맨 아래 LAST_YEAR의 시행처에서 직접 확인하라는 안내와 링크, 작년 첫 접수일을 보여 줍니다:
//   네트워크관리사 1·2급(2027년 일정을 못 찾음), 게임 3종(공식 사이트에 아직 2026년 일정만 있음), AICE Associate(공지는 있으나 내용을 못 엶)
// 대부분 공식 자료를 옮긴 안내 글에서 확인했습니다. 정식 배포 전에 팀원이 시행처 공고와 대조하세요.

// 큐넷 기능사. 고용노동부 공고 제2026-518호 내용을 옮긴 글: https://quz.co.kr/고객센터/공지사항/33920/  (2회 접수는 3월 18일 제외)
const CRAFTSMAN = [
  ["2027-01-05", "2027-01-08", "2027-01-19", "2027-01-23", "2027-01-29"],
  ["2027-03-15", "2027-03-19", "2027-04-03", "2027-04-08", "2027-04-21"],
  ["2027-06-07", "2027-06-10", "2027-06-26", "2027-06-30", "2027-07-07"],
  ["2027-08-23", "2027-08-26", "2027-09-21", "2027-09-25", "2027-09-30"]
];
// 큐넷 기사·산업기사·서비스 분야 (출처 위와 같음)
const ENGINEER = [
  ["2027-01-18", "2027-01-21", "2027-02-12", "2027-03-02", "2027-03-10"],
  ["2027-04-12", "2027-04-15", "2027-05-07", "2027-05-26", "2027-06-02"],
  ["2027-07-20", "2027-07-23", "2027-08-13", "2027-09-01", "2027-09-08"]
];
// KCA 1·2·4회. 정보보안기사 기준: https://weareclubstudy.com/tools/exam-schedule/info-security-engineer
const KCA = [
  ["2027-01-25", "2027-01-28", "2027-02-10", "2027-03-05", "2027-03-12"],
  ["2027-05-10", "2027-05-14", "2027-05-24", "2027-06-14", "2027-06-18"],
  ["2027-08-30", "2027-09-02", "2027-09-13", "2027-10-08", "2027-10-15"]
];
// KPC GTQ 1~3회. 1·2회 접수일·시험일: https://license.kpc.or.kr/  3회와 발표일: https://passcal.kr/gtq  (4회부터는 확인 후 추가)
const GTQ = [
  ["2026-12-23", "2026-12-30", "2027-01-23", "2027-01-23", "2027-02-12"],
  ["2027-01-27", "2027-02-03", "2027-02-27", "2027-02-27", "2027-03-19"],
  ["2027-02-24", "2027-03-03", "2027-03-27", "2027-03-27", "2027-04-16"]
];
const oneDay = (rows) => rows.map(([from, to, exam, result]) => [from, to, exam, exam, result]);

// stage: 첫 단계 시험 이름, unsure: true면 화면에 "날짜 확인 중"을 붙임
export const EXAM_SCHEDULE = {
  programming: { stage: "필기", rounds: CRAFTSMAN },
  webdesign: { stage: "필기", rounds: CRAFTSMAN },
  "computer-graphics": { stage: "필기", rounds: CRAFTSMAN },
  "info-device": { stage: "필기", rounds: [CRAFTSMAN[0], CRAFTSMAN[1], CRAFTSMAN[3]] }, // 3회는 시행하지 않음
  multimedia: { stage: "필기", rounds: ENGINEER },
  "info-processing-engineer": { stage: "필기", rounds: ENGINEER },
  "info-processing-industrial": { stage: "필기", rounds: ENGINEER },
  "office-automation": { stage: "필기", rounds: ENGINEER },
  "computer-system-engineer": { stage: "필기", rounds: [ENGINEER[0], ENGINEER[2]] }, // 1·3회만

  "security-engineer": { stage: "필기", rounds: KCA },
  // 임시: 아래 4종은 정보보안기사와 같은 KCA 정기검정 날짜로 넣은 값. 종목별 일정과 대조해야 함
  "security-industrial": { stage: "필기", rounds: KCA, unsure: true },
  "telecom-engineer": { stage: "필기", rounds: KCA, unsure: true },
  "telecom-industrial": { stage: "필기", rounds: KCA, unsure: true },
  "telecom-craftsman": { stage: "필기", rounds: [KCA[0]], unsure: true }, // 일반 응시자는 연 1회

  // 데이터자격검정(한국데이터산업진흥원). ADsP: https://www.wowpass.com/ExamInfo/235475
  adsp: { stage: "", rounds: oneDay([
    ["2027-01-25", "2027-01-29", "2027-02-27", "2027-03-26"],
    ["2027-04-12", "2027-04-16", "2027-05-15", "2027-06-11"],
    ["2027-07-12", "2027-07-16", "2027-08-14", "2027-09-10"],
    ["2027-09-27", "2027-10-01", "2027-10-31", "2027-11-26"]
  ]) },
  // 민규 조사(2026-12-16)
  sqld: { stage: "", rounds: oneDay([
    ["2027-02-01", "2027-02-05", "2027-03-13", "2027-04-09"],
    ["2027-04-26", "2027-04-30", "2027-05-29", "2027-06-25"],
    ["2027-07-26", "2027-07-30", "2027-08-28", "2027-09-24"],
    ["2027-10-12", "2027-10-18", "2027-11-14", "2027-12-10"]
  ]) },
  // https://weareclubstudy.com/tools/exam-schedule/data-architecture
  dasp: { stage: "", rounds: oneDay([
    ["2027-02-22", "2027-02-26", "2027-03-27", "2027-04-23"],
    ["2027-08-23", "2027-08-27", "2027-09-25", "2027-10-22"]
  ]) },
  // https://weareclubstudy.com/tools/exam-schedule/sqlp
  sqlp: { stage: "", rounds: oneDay([
    ["2027-02-01", "2027-02-05", "2027-03-13", "2027-04-09"],
    ["2027-07-26", "2027-07-30", "2027-08-28", "2027-09-24"]
  ]) },
  // https://weareclubstudy.com/tools/exam-schedule/adp
  adp: { stage: "필기", rounds: oneDay([
    ["2027-01-25", "2027-01-29", "2027-02-27", "2027-03-26"],
    ["2027-07-12", "2027-07-16", "2027-08-14", "2027-09-10"]
  ]) },
  // 민규 조사(고용노동부 공고 제2026-518호 직접 확인)
  "bigdata-engineer": { stage: "필기", rounds: oneDay([
    ["2027-03-08", "2027-03-12", "2027-04-10", "2027-04-30"],
    ["2027-08-02", "2027-08-06", "2027-09-04", "2027-09-24"]
  ]) },

  // KAIT. https://weareclubstudy.com/tools/exam-schedule/linux-master-2 (1회 접수일·시험일은 https://www.ihd.or.kr/memaccept1.do 와 같음)
  linux2: { stage: "1차", rounds: oneDay([
    ["2026-12-28", "2027-01-08", "2027-01-30", "2027-02-03"],
    ["2027-04-05", "2027-04-16", "2027-05-01", "2027-05-05"],
    ["2027-07-05", "2027-07-16", "2027-07-31", "2027-08-04"],
    ["2027-10-04", "2027-10-15", "2027-10-30", "2027-11-03"]
  ]) },
  // https://weareclubstudy.com/tools/exam-schedule/linux-master-1 (1회 발표일은 확인 못 함)
  linux1: { stage: "1차", rounds: oneDay([
    ["2027-01-25", "2027-02-05", "2027-03-13", null],
    ["2027-08-02", "2027-08-13", "2027-09-04", "2027-10-01"]
  ]) },

  gtq1: { stage: "", rounds: GTQ },
  gtq2: { stage: "", rounds: GTQ }
};

// API나 웹 조회로 2027년 일정을 얻지 못한 자격증: [2026년 첫 접수 시작, 마감, 시행처 일정 페이지, 2027년 일정이 아직 안 나왔으면 true]
export const LAST_YEAR = {
  // https://www.kgq.or.kr/service/rcpt/sc_list.do
  "game-programming": ["2026-04-08", "2026-04-17", "https://www.kgq.or.kr/service/rcpt/sc_list.do", true],
  "game-graphics": ["2026-04-08", "2026-04-17", "https://www.kgq.or.kr/service/rcpt/sc_list.do", true],
  "game-planning": ["2026-04-08", "2026-04-17", "https://www.kgq.or.kr/service/rcpt/sc_list.do", true],
  // https://itwiki.kr/w/네트워크관리사_교본
  network2: ["2026-01-06", "2026-01-09", "https://www.icqa.or.kr/cn/page/network"],
  network1: ["2026-03-10", "2026-03-13", "https://www.icqa.or.kr/cn/page/network"],
  // https://aice.study/certi/examSchedule
  "aice-associate": ["2026-02-02", "2026-02-20", "https://aice.study/certi/examSchedule"]
};
