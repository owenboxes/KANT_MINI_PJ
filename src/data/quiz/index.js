// 연습 문제 데이터 30종. 자격증(certs.js)과 id로 연결합니다. 목표는 자격증마다 90문제 = 하루 3개 × 30일
// 자격증 이름·시행처·공식 문제 링크는 certs.js에, 시험 날짜는 examSchedule.js에 있으므로 여기에 다시 적지 않습니다.
// 모르는 값은 null 입니다. 직접 만든 문제만 넣고, 기출·복원 문제는 쓰지 않습니다.
//
// 자격증 한 줄 (이 파일의 QUIZ)
//   id        certs.js의 id와 똑같이
//   subjects  문제를 낼 과목. certs.js의 studyOrder에서 "실기:"만 빼고, "1차:"·"2차:" 앞말은 지움. 실기만 있으면 실기 과목
//   source    과목 나누기의 근거: 공식 출제기준 주소, 비교한 날, 확인 상태("확인 중" / "확인 완료"). certs.js의 source와 같은 방식
//   readyDays 1일 차부터 이어서 검증이 끝난 날 수(0~30). 0이면 아직 보여 줄 문제가 없음.
//             문제 파일을 열지 않고도 알 수 있게 적어 둠. 실제와 다르면 check.mjs가 알려 줌
//   parts     문제 파일. 한 파일에 30문제. 아직 안 만들었으면 []. 새 파일을 만들면 여기에도 꼭 추가
//             예: parts: [() => import("./programming-1.js")]
//
// 문제 한 개 (문제 파일은 자격증 id-1.js, -2.js, -3.js로 만들고 export default [ 문제들 ])
//   id        자격증 id + 번호 3자리. 저장된 답과 연결되므로 한 번 정하면 바꾸거나 다시 쓰지 않음
//   certId    certs.js의 id
//   day       1~30일 차. 1 = D-30에 열림, 30 = D-1에 열림. 1일 차 3문제는 로그인 전 맛보기로도 씀
//   subject   위 subjects 중 하나
//   question  문제
//   code      문제에 나오는 코드. 없으면 null
//   choices   보기 4개
//   answer    정답 번호 1~4
//   explain   해설
//   status    사용자에게 보여 줘도 되는 문제인지. certs.js의 source.status와 같은 값을 씀
//             "확인 중"   아직 검증하지 않음. 배포한 화면에 안 나옴. 고친 문제도 여기로 되돌림
//             "확인 완료" 검증(정답을 가리고 풀기, 해설 확인)을 통과함. 화면에 나옴
//
// 사용자가 고른 답은 여기에 적지 않습니다. userStore.js의 saveAnswer가 사용자 DB에 { 문제 id: 고른 보기 번호 }로 저장합니다.
//
// 고친 뒤에는 검사: node src/data/quiz/check.mjs
import { findCert } from "../certs.js";

// 개발할 때(npm run dev)는 "확인 중"인 문제도 미리 보여 줌. 배포한 사이트에는 "확인 완료"만 나와요.
const PREVIEW = Boolean(import.meta.env?.DEV); // check.mjs는 Node로 실행해서 env가 없음

export const QUIZ = [
  // 프로그래밍기능사
  {
    id: "programming",
    subjects: ["프로그래밍 언어", "응용SW기초기술", "SQL 활용", "정보시스템 기초기술"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./programming-1.js"), () => import("./programming-2.js"), () => import("./programming-3.js")]
  },
  // 웹디자인개발기능사
  {
    id: "webdesign",
    subjects: ["웹페이지구현", "웹페이지제작"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./webdesign-1.js"), () => import("./webdesign-2.js"), () => import("./webdesign-3.js")]
  },
  // SQLD (SQL 개발자)
  {
    id: "sqld",
    subjects: ["데이터 모델링의 이해", "SQL 기본 및 활용"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./sqld-1.js"), () => import("./sqld-2.js"), () => import("./sqld-3.js")]
  },
  // ADsP (데이터분석 준전문가)
  {
    id: "adsp",
    subjects: ["데이터 이해", "데이터 분석 기획", "데이터 분석"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./adsp-1.js"), () => import("./adsp-2.js"), () => import("./adsp-3.js")]
  },
  // 리눅스마스터 2급
  {
    id: "linux2",
    subjects: ["리눅스 일반", "리눅스 운영 및 관리", "리눅스 활용"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./linux2-1.js"), () => import("./linux2-2.js"), () => import("./linux2-3.js")]
  },
  // 네트워크관리사 2급 (2027년 시험 날짜를 아직 모름)
  {
    id: "network2",
    subjects: ["네트워크 일반", "TCP/IP", "NOS (네트워크 운영체제)", "네트워크 운용기기"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./network2-1.js"), () => import("./network2-2.js"), () => import("./network2-3.js")]
  },
  // 게임프로그래밍전문가 (2027년 시험 날짜를 아직 모름)
  {
    id: "game-programming",
    subjects: ["게임 프로그래밍 방법론", "게임 알고리즘과 설계", "게임 콘텐츠 프로그래밍"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./game-programming-1.js"), () => import("./game-programming-2.js"), () => import("./game-programming-3.js")]
  },
  // 컴퓨터그래픽기능사
  {
    id: "computer-graphics",
    subjects: ["시각디자인일반", "컴퓨터그래픽"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./computer-graphics-1.js"), () => import("./computer-graphics-2.js"), () => import("./computer-graphics-3.js")]
  },
  // 멀티미디어콘텐츠제작전문가
  {
    id: "multimedia",
    subjects: ["멀티미디어개론", "멀티미디어 기획 및 디자인", "멀티미디어 저작", "멀티미디어 제작 기술"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./multimedia-1.js"), () => import("./multimedia-2.js"), () => import("./multimedia-3.js")]
  },
  // 게임그래픽전문가 (2027년 시험 날짜를 아직 모름)
  {
    id: "game-graphics",
    subjects: ["게임 그래픽 개론", "게임 그래픽 제작Ⅰ", "게임 그래픽 제작Ⅱ"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./game-graphics-1.js"), () => import("./game-graphics-2.js"), () => import("./game-graphics-3.js")]
  },
  // 게임기획전문가 (2027년 시험 날짜를 아직 모름)
  {
    id: "game-planning",
    subjects: ["게임 콘텐츠 기획", "게임 시스템 기획", "게임 레벨 기획"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./game-planning-1.js"), () => import("./game-planning-2.js"), () => import("./game-planning-3.js")]
  },
  // GTQ 그래픽기술자격 1급 (실기만 있는 시험. 4지선다로 만들지 팀 확인 필요)
  {
    id: "gtq1",
    subjects: ["포토샵 실무작업"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./gtq1-1.js"), () => import("./gtq1-2.js"), () => import("./gtq1-3.js")]
  },
  // GTQ 그래픽기술자격 2급 (실기만 있는 시험. 4지선다로 만들지 팀 확인 필요)
  {
    id: "gtq2",
    subjects: ["포토샵 실무작업"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./gtq2-1.js"), () => import("./gtq2-2.js"), () => import("./gtq2-3.js")]
  },
  // DAsP (데이터아키텍처 준전문가)
  {
    id: "dasp",
    subjects: ["전사아키텍처 이해", "데이터 요건 분석", "데이터 표준화", "데이터 모델링"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./dasp-1.js"), () => import("./dasp-2.js"), () => import("./dasp-3.js")]
  },
  // AICE Associate (실기만 있는 시험. 4지선다로 만들지 팀 확인 필요. 2027년 시험 날짜를 아직 모름)
  {
    id: "aice-associate",
    subjects: ["파이썬"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./aice-associate-1.js"), () => import("./aice-associate-2.js"), () => import("./aice-associate-3.js")]
  },
  // 리눅스마스터 1급
  {
    id: "linux1",
    subjects: ["리눅스 실무의 이해", "리눅스 시스템 관리", "네트워크 및 서비스의 활용"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./linux1-1.js"), () => import("./linux1-2.js"), () => import("./linux1-3.js")]
  },
  // 정보기기운용기능사
  {
    id: "info-device",
    subjects: ["네트워크 구성", "정보기기 유지보수", "정보기기 설치운영"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./info-device-1.js"), () => import("./info-device-2.js"), () => import("./info-device-3.js")]
  },
  // 정보통신기능사
  {
    id: "telecom-craftsman",
    subjects: ["정보통신일반", "컴퓨터시스템", "통신시스템 구축·운용", "정보설비기준"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./telecom-craftsman-1.js"), () => import("./telecom-craftsman-2.js"), () => import("./telecom-craftsman-3.js")]
  },
  // 정보처리산업기사
  {
    id: "info-processing-industrial",
    subjects: ["정보시스템 기반 기술", "프로그래밍언어 활용", "데이터베이스 활용"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./info-processing-industrial-1.js"), () => import("./info-processing-industrial-2.js"), () => import("./info-processing-industrial-3.js")]
  },
  // 정보처리기사
  {
    id: "info-processing-engineer",
    subjects: ["소프트웨어설계", "소프트웨어개발", "데이터베이스구축", "프로그래밍언어활용", "정보시스템구축관리"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./info-processing-engineer-1.js"), () => import("./info-processing-engineer-2.js"), () => import("./info-processing-engineer-3.js")]
  },
  // 사무자동화산업기사
  {
    id: "office-automation",
    subjects: ["사무자동화시스템", "프로그래밍일반", "네트워크 일반"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./office-automation-1.js"), () => import("./office-automation-2.js"), () => import("./office-automation-3.js")]
  },
  // 컴퓨터시스템기사
  {
    id: "computer-system-engineer",
    subjects: ["운영체제 및 시스템 소프트웨어", "컴퓨터 구조", "컴퓨터 프로그래밍", "디지털 회로 및 데이터 통신"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./computer-system-engineer-1.js"), () => import("./computer-system-engineer-2.js"), () => import("./computer-system-engineer-3.js")]
  },
  // SQLP (SQL 전문가)
  {
    id: "sqlp",
    subjects: ["데이터 모델링의 이해", "SQL 기본 및 활용", "SQL 고급 활용 및 튜닝"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./sqlp-1.js"), () => import("./sqlp-2.js"), () => import("./sqlp-3.js")]
  },
  // ADP (데이터분석 전문가)
  {
    id: "adp",
    subjects: ["데이터 이해", "데이터 처리 기술 이해", "데이터 분석 기획", "데이터 분석", "데이터 시각화"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./adp-1.js"), () => import("./adp-2.js"), () => import("./adp-3.js")]
  },
  // 빅데이터분석기사
  {
    id: "bigdata-engineer",
    subjects: ["빅데이터 분석 기획", "빅데이터 탐색", "빅데이터 모델링", "빅데이터 결과 해석"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./bigdata-engineer-1.js"), () => import("./bigdata-engineer-2.js"), () => import("./bigdata-engineer-3.js")]
  },
  // 네트워크관리사 1급 (2027년 시험 날짜를 아직 모름)
  {
    id: "network1",
    subjects: ["네트워크 일반", "TCP/IP", "NOS (네트워크 운영체제)", "네트워크 운용기기", "정보보호개론"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./network1-1.js"), () => import("./network1-2.js"), () => import("./network1-3.js")]
  },
  // 정보보안산업기사
  {
    id: "security-industrial",
    subjects: ["시스템보안", "네트워크보안", "어플리케이션보안", "정보보안일반"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./security-industrial-1.js"), () => import("./security-industrial-2.js"), () => import("./security-industrial-3.js")]
  },
  // 정보보안기사
  {
    id: "security-engineer",
    subjects: ["시스템보안", "네트워크보안", "어플리케이션보안", "정보보안일반", "정보보안관리 및 법규"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./security-engineer-1.js"), () => import("./security-engineer-2.js"), () => import("./security-engineer-3.js")]
  },
  // 정보통신산업기사
  {
    id: "telecom-industrial",
    subjects: ["정보전송일반", "정보통신기기", "정보통신네트워크", "컴퓨터 일반 및 정보설비 기준"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./telecom-industrial-1.js"), () => import("./telecom-industrial-2.js"), () => import("./telecom-industrial-3.js")]
  },
  // 정보통신기사
  {
    id: "telecom-engineer",
    subjects: ["정보전송일반", "정보통신기기", "정보통신네트워크", "정보시스템운용", "컴퓨터 일반 및 정보설비 기준"],
    source: { url: null, checkedAt: null, status: "확인 중" },
    readyDays: 30,
    parts: [() => import("./telecom-engineer-1.js"), () => import("./telecom-engineer-2.js"), () => import("./telecom-engineer-3.js")]
  }
];

export function findQuiz(id) {
  return QUIZ.find((q) => q.id === id) || null;
}

// 1일 차부터 이어서 풀 수 있는 날 수(0~30)
export function readyDaysOf(id) {
  const quiz = findQuiz(id);
  if (!quiz) return 0;
  return PREVIEW && quiz.parts.length > 0 ? 30 : quiz.readyDays;
}

// 자격증 + 문제를 합쳐서 돌려줍니다: { cert, subjects, source, questions }. 없는 자격증이면 null
// 고른 자격증의 문제 파일만 불러와요. all: true면 검증 전 문제도 줍니다. 개발할 때는 늘 줍니다.
export async function loadQuiz(id, { all = PREVIEW } = {}) {
  const cert = findCert(id);
  const quiz = findQuiz(id);
  if (!cert || !quiz) return null;
  const files = await Promise.all(quiz.parts.map((load) => load()));
  const questions = files.flatMap((file) => file.default);
  return { cert, subjects: quiz.subjects, source: quiz.source, questions: all ? questions : questions.filter((q) => q.status === "확인 완료") };
}
