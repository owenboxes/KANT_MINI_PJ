// "오늘 푼 문제"를 이 기기에 기억하는 곳. 담당: 나래
//
// 저장한 답에는 날짜가 없어서, 시험 기간(30일차가 날마다 다시 나옴)과 다음 회차에는 예전에 푼 답이 남아 있어요.
// 그때만 여기에 적힌 문제를 오늘 푼 것으로 봅니다. 그 밖의 날에는 저장한 답을 그대로 믿어요.
import { hasOldAnswers } from "./quiz.js";
import { toDateText } from "./date.js";

const KEY = "ddajago-solved-today"; // { date: "2027-01-19", ids: ["programming-088"] }
let memory = null; // 저장이 막힌 브라우저에서도 화면을 옮기는 동안은 기억하게

function readIds() {
  let saved = memory;
  try { saved = JSON.parse(localStorage.getItem(KEY)) ?? memory; } catch { /* 저장이 막힌 브라우저 */ }
  return saved?.date === toDateText(new Date()) && Array.isArray(saved.ids) ? saved.ids : []; // 날이 바뀌면 처음부터
}

function writeIds(ids) {
  memory = { date: toDateText(new Date()), ids };
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* memory만 씀 */ }
}

export const markSolved = (id) => writeIds([...new Set([...readIds(), id])]);
export const unmarkSolved = (id) => writeIds(readIds().filter((x) => x !== id));

// 저장한 답이 오늘 푼 것인지. 오늘 차례인 문제에만 쓰세요
export const isTodaysAnswer = (certId, id) => !hasOldAnswers(certId) || readIds().includes(id);

// 화면에 보여 줄 답. 오늘 차례(open일차)인 문제는 오늘 고른 답만, 지난 문제는 저장한 답을 그대로. 없으면 undefined
export const shownAnswer = (certId, q, open, answers) => (q.day === open && !isTodaysAnswer(certId, q.id) ? undefined : answers?.[q.id]);
