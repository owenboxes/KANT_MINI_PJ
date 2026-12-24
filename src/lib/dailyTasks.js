// 오늘 할 일 3개를 규칙으로 고릅니다. (PRD_2차.md "기능 3") 담당: 영성
// 같은 날, 같은 자격증이면 늘 같은 3개가 나와요.
import { findCert } from "../data/certs.js";
import { EXAM_SCHEDULE } from "../data/examSchedule.js";

const pad = (n) => String(n).padStart(2, "0");

// certId: 가장 먼저 준비할 자격증, quizOpen: 오늘 풀 연습 문제가 열려 있는지
// quizOpen은 홈(HomeSamples.jsx)이 quiz.js의 isQuizOpen으로 넘겨줍니다. 열린 문제가 없으면 "공식 공개문제 살펴보기"가 나와요.
export function dailyTasks(certId, date = new Date(), quizOpen = false) {
  const { studyOrder } = findCert(certId);
  // 처음에는 필기(1차)부터 준비하므로 실기·2차 과목은 뺌. 실기만 있는 자격증은 실기 과목을 씀
  const first = studyOrder.filter((s) => !/^(실기|2차):/.test(s));
  const subjects = first.length > 0 ? first : studyOrder;
  const dayNumber = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000; // 날마다 1씩 커짐
  const subject = subjects[dayNumber % subjects.length].replace(/^[^:]*: /, "");

  const now = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const applying = EXAM_SCHEDULE[certId]?.rounds.some(([from, to]) => from <= now && now <= to);

  return [
    { id: "study", text: `${subject} 30분 공부하기`, done: false },
    quizOpen
      ? { id: "quiz", text: "오늘의 연습 문제 3개 풀기", done: false }
      : { id: "sample", text: "공식 공개문제 한 번 살펴보기", done: false },
    applying
      ? { id: "apply", text: "원서 접수하기", done: false }
      : { id: "review", text: "어제 공부한 내용 5분 복습하기", done: false }
  ];
}
