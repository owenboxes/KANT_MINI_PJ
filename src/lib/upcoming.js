// 홈 "다가오는 일정": 가장 먼저 준비할 자격증 하나의 다음 시험 일정을 카드에 넣을 모양으로 바꿉니다.
import { findCert } from "../data/certs.js";
import { EXAM_SCHEDULE, LAST_YEAR } from "../data/examSchedule.js";

const pad = (n) => String(n).padStart(2, "0");
const toText = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const short = (date) => `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일`;
const range = (from, to) => (from === to ? "" : `${short(from)} ~ ${short(to)}`);

// 아직 접수할 수 있는 가장 가까운 회차를 골라 접수 → 시험 → 합격 발표 순서로 돌려줍니다. 없으면 빈 목록
export function examEvents(id, name, today = new Date()) {
  const plan = EXAM_SCHEDULE[id];
  if (!plan) return [];
  const now = toText(today); // "YYYY-MM-DD"는 글자끼리 비교해도 날짜 순서와 같음
  const round = plan.rounds.find(([, applyEnd]) => applyEnd >= now);
  if (!round) return [];

  const [applyStart, applyEnd, examStart, examEnd, result] = round;
  const isOpen = applyStart <= now; // 접수가 이미 시작됐으면 마감일을 알려 줌
  const exam = plan.stage ? `${plan.stage} 시험` : "시험";
  const events = [
    { id: "apply", date: isOpen ? applyEnd : applyStart, title: `${name} 원서 접수 ${isOpen ? "마감" : "시작"}`, sub: `접수 ${range(applyStart, applyEnd)}` },
    { id: "exam", date: examStart, title: `${name} ${exam}`, sub: examStart === examEnd ? "" : `${range(examStart, examEnd)} 중 하루` }
  ];
  if (result) events.push({ id: "result", date: result, title: `${name} ${plan.stage ? `${plan.stage} ` : ""}합격 발표`, sub: "" });
  return plan.unsure ? events.map((e) => ({ ...e, sub: [e.sub, "날짜 확인 중"].filter(Boolean).join(" · ") })) : events;
}

// 보여 줄 날짜가 없을 때의 안내: { text 문구, last 작년 접수일, site 시행처 이름, url 시행처 주소 }
export function checkGuide(id) {
  const cert = findCert(id);
  const site = cert.issuer.replace(/\s*\(.*\)$/, ""); // "한국정보통신자격협회 (ICQA)" → "한국정보통신자격협회"
  const last = LAST_YEAR[id];
  if (!last) return { text: "다음 시험 일정은 확인 중이에요", last: "", site, url: cert.links.apply };
  return {
    // 사이트는 열리지만 2027년 일정이 아직 없는 곳(게임 3종)과, 사이트를 자동으로 읽지 못한 곳을 나눠서 안내
    text: last[3]
      ? "2027년 일정이 아직 나오지 않았어요. 시행처에서 확인해 주세요"
      : "시행처 사이트 권한 문제로 일정을 직접 확인해야 해요",
    last: `2026년 첫 접수는 ${range(last[0], last[1])}이었어요`,
    site,
    url: last[2]
  };
}
