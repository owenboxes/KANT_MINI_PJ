// 연습 문제: 시험일로 "보여 줄 자격증"과 "오늘까지 열린 날"을 계산합니다. (PRD_2차.md "기능 4") 담당: 나래
//
// 쓰는 법
//   nextExam("programming")      다음 시험 { examStart, examEnd, stage, unsure, dday }. 일정을 모르면 null
//   openDay("programming")       오늘까지 열린 날. 0 = 아직 안 열림, 1 = D-30, 30 = D-1부터 시험 기간 끝까지
//   practiceCerts(["adsp"])      지금 문제를 풀 수 있는 자격증 목록 (내 추천 자격증 먼저, 그다음 시험이 가까운 순서)
//   isQuizOpen("programming")    오늘 풀 문제가 실제로 있는지. 홈의 dailyTasks(…, quizOpen)에 넘길 값
import { CERTS } from "../data/certs.js";
import { EXAM_SCHEDULE } from "../data/examSchedule.js";
import { findQuiz } from "../data/quiz/index.js";

export const LAST_DAY = 30;
export const PER_DAY = 3;

const pad = (n) => String(n).padStart(2, "0");
const toText = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// 날짜만 비교하려고 UTC로 바꿔서 셈 (시각이나 시간대 때문에 하루가 어긋나지 않게)
const dayNumber = (text) => Date.parse(`${text}T00:00:00Z`) / 86400000;

// 접수가 끝났어도 시험이 남았으면 그 회차를 씀. 시험 마지막 날이 지나면 다음 회차로 넘어감
export function nextExam(certId, today = new Date()) {
  const plan = EXAM_SCHEDULE[certId];
  const now = toText(today);
  const round = plan?.rounds.find(([, , , examEnd]) => examEnd >= now);
  if (!round) return null;
  const [, , examStart, examEnd] = round;
  return { examStart, examEnd, stage: plan.stage, unsure: Boolean(plan.unsure), dday: dayNumber(examStart) - dayNumber(now) };
}

export function openDay(certId, today = new Date()) {
  const exam = nextExam(certId, today);
  if (!exam || exam.dday > LAST_DAY) return 0;
  return Math.min(LAST_DAY, LAST_DAY + 1 - exam.dday);
}

export function practiceCerts(myIds = [], today = new Date()) {
  const rank = (id) => (myIds.includes(id) ? 0 : 1);
  return CERTS
    .filter((cert) => openDay(cert.id, today) > 0)
    .map((cert) => ({ cert, exam: nextExam(cert.id, today), open: openDay(cert.id, today) }))
    .sort((a, b) => rank(a.cert.id) - rank(b.cert.id) || a.exam.dday - b.exam.dday);
}

export function isQuizOpen(certId, today = new Date()) {
  const open = openDay(certId, today);
  return open > 0 && (findQuiz(certId)?.readyDays ?? 0) >= open;
}

export const questionsOf = (questions, day) => questions.filter((q) => q.day === day).slice(0, PER_DAY);

export const ddayText = ({ dday, stage }) => `${stage ? `${stage} ` : ""}${dday > 0 ? `D-${dday}` : "시험 기간"}`;
export const shortDate = (text) => `${Number(text.slice(5, 7))}월 ${Number(text.slice(8))}일`;
