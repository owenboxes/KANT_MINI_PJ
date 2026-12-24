// 추천 카드의 원서 접수 안내. 날짜는 examSchedule.js에서 읽기만 합니다. 담당: 태호
// 회차를 고르는 기준은 홈 "다가오는 일정"(upcoming.js의 examEvents)과 같아요: 아직 접수할 수 있는 가장 가까운 회차
import { EXAM_SCHEDULE, LAST_YEAR } from "../data/examSchedule.js";

const pad = (n) => String(n).padStart(2, "0");
const toText = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const short = (date) => `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일`;
const range = (from, to) => (from === to ? short(from) : `${short(from)} ~ ${short(to)}`);
const daysTo = (date, now) => Math.round((Date.parse(date) - Date.parse(now)) / 86400000);

// 세 가지 중 하나를 돌려줍니다. (와이어프레임 4번)
//   접수 중   : { state: "open", title, period, dday: "마감 D-6", start }
//   접수 예정 : { state: "soon", title, period, dday: "D-32", start }
//   일정 없음 : { state: "none", title, period: "2026년 첫 접수는 …", dday: "", start: "" }
export function applyInfo(id, today = new Date()) {
  const now = toText(today); // "YYYY-MM-DD"는 글자끼리 비교해도 날짜 순서와 같음
  const plan = EXAM_SCHEDULE[id];
  const round = plan?.rounds.find(([, end]) => end >= now);
  if (round) {
    const [start, end] = round;
    const open = start <= now;
    const left = daysTo(open ? end : start, now);
    return {
      state: open ? "open" : "soon",
      title: `${plan.stage ? `${plan.stage} ` : ""}원서 접수 ${open ? "중" : "예정"}`,
      period: range(start, end) + (plan.unsure ? " · 날짜 확인 중" : ""), // 임시로 넣은 날짜는 홈처럼 표시
      dday: open ? (left === 0 ? "오늘 마감" : `마감 D-${left}`) : `D-${left}`,
      start
    };
  }
  const last = LAST_YEAR[id];
  if (!last) return { state: "none", title: "다음 시험 일정은 확인 중이에요", period: "", dday: "", start: "" };
  const year = Number(last[0].slice(0, 4));
  return {
    state: "none",
    title: `${year + 1}년 일정이 아직 나오지 않았어요`,
    period: `${year}년 첫 접수는 ${range(last[0], last[1])}이었어요`,
    dday: "",
    start: ""
  };
}
