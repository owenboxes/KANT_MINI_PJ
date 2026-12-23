// 다가오는 일정 카드 (C안: 타임라인)
// - 홈 화면 '2차 후보' 카드 3개 중 오른쪽 카드
// - 사이트의 .soon / .soon-head / .soon-badge / .soon-box 클래스를 그대로 쓰고,
//   달라지는 부분만 UpcomingSchedule.css 에서 덮어쓴다.
//
// 사용법
//   <UpcomingSchedule />                    → '준비 중' (지금 홈에 넣을 모양)
//   <UpcomingSchedule events={[...]} />     → 타임라인 (일정 데이터가 생긴 뒤)
//   <UpcomingSchedule events={[]} />        → 일정 0개 안내
//
// events 한 개의 모양
//   { id: "adsp-apply-end", date: "2027-01-05", title: "ADsP 원서 접수 마감", sub: "데이터자격검정 · 온라인 접수" }
//   date 는 "YYYY-MM-DD" 문자열. 날짜는 큐넷·데이터자격검정 공식 공고에서 확인한 것만 넣는다.

import "./UpcomingSchedule.css";

const MAX_ITEMS = 3; // 한 일정이 세 줄이라 3개를 넘으면 카드가 너무 길어진다

// "YYYY-MM-DD" 를 그 지역 날짜의 0시로 읽는다 (new Date("YYYY-MM-DD") 는 UTC로 읽혀서 하루가 어긋날 수 있음)
function parseDay(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function startOfToday(today) {
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

// 오늘부터 그 날까지 남은 날 수 (오늘 = 0, 내일 = 1, 지난 날 = 음수)
export function daysLeft(dateStr, today = new Date()) {
  const ms = parseDay(dateStr) - startOfToday(today);
  return Math.round(ms / 86400000);
}

export function ddayLabel(n) {
  return n === 0 ? "D-day" : `D-${n}`;
}

function formatDate(dateStr) {
  const d = parseDay(dateStr);
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
}

// 지난 일정은 빼고, 가까운 날짜 순으로 최대 3개
export function pickUpcoming(events, today = new Date()) {
  return events
    .map((e) => ({ ...e, left: daysLeft(e.date, today) }))
    .filter((e) => e.left >= 0)
    .sort((a, b) => a.left - b.left)
    .slice(0, MAX_ITEMS);
}

function PreparingBox() {
  return (
    <div className="soon-box schedule-preparing">
      <span className="schedule-hint" aria-hidden="true">
        <span className="schedule-hint-dot is-next" />
        <span className="schedule-hint-line" />
        <span className="schedule-hint-dot" />
        <span className="schedule-hint-line" />
        <span className="schedule-hint-dot is-later" />
      </span>
      시험까지 순서대로 보여 드릴게요
    </div>
  );
}

function EmptyBox() {
  return (
    <div className="soon-box schedule-empty">
      <span className="schedule-empty-ring" aria-hidden="true" />
      다가오는 시험 일정이 아직 없어요
    </div>
  );
}

function Timeline({ items }) {
  return (
    <ol className="schedule-timeline">
      {items.map((e, i) => (
        <li key={e.id ?? `${e.date}-${e.title}`} className={i === 0 ? "schedule-item is-next" : "schedule-item"}>
          <span className="schedule-rail" aria-hidden="true">
            <span className="schedule-dot" />
            <span className="schedule-line" />
          </span>
          <span className="schedule-body">
            <span className="schedule-when">
              {formatDate(e.date)} · {ddayLabel(e.left)}
            </span>
            <span className="schedule-title">{e.title}</span>
            {e.sub && <span className="schedule-sub">{e.sub}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function UpcomingSchedule({ events, today = new Date() }) {
  // events 를 안 넘기면 '준비 중'
  const preparing = events === undefined || events === null;
  const items = preparing ? [] : pickUpcoming(events, today);

  return (
    <article className="soon schedule-card">
      <div className="soon-head">
        <h2>다가오는 일정</h2>
        {preparing && <span className="soon-badge">준비 중</span>}
      </div>
      {preparing ? <PreparingBox /> : items.length === 0 ? <EmptyBox /> : <Timeline items={items} />}
    </article>
  );
}
