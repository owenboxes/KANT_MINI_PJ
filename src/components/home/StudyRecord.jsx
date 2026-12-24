import { useState } from "react";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 색 단계: 0개 = 0, 1개 = 1, 2개 = 2, 3개 이상 = 3
const levelOf = (count) => Math.min(count, 3);

// 며칠 연속으로 공부했는지 거꾸로 셉니다. 오늘 아직 안 했으면 어제까지의 연속 일수를 보여 줍니다.
function streakOf(done) {
  let n = 0;
  const last = done[done.length - 1] > 0 ? done.length - 1 : done.length - 2;
  for (let i = last; i >= 0 && done[i] > 0; i -= 1) n += 1;
  return n;
}

// 한 달 공부 기록 (깃허브 잔디처럼 많이 한 날일수록 진하게). 날짜에 마우스를 올리면 그날 한 일이 작은 팝업으로 나오고, 누르면 달력 아래에도 나옵니다.
// record.names: { 24: ["끝낸 할 일", …] } 날짜별로 끝낸 할 일 이름. 없는 날은 개수만 보여 줍니다.
export default function StudyRecord({ record }) {
  const { year, month, today, done, names = {} } = record;
  const [picked, setPicked] = useState(null); // 누른 날짜
  const [tip, setTip] = useState(null); // 팝업을 띄운 날짜 { day, top }
  const about = (day) => `${month}월 ${day}일 · 할 일 ${done[day - 1] || 0}개 완료`;
  const blanks = new Date(year, month - 1, 1).getDay();
  const lastDay = new Date(year, month, 0).getDate();
  const studied = done.filter((n) => n > 0).length;
  const streak = streakOf(done);
  // 팝업의 가로 위치(%). 같은 비율만큼 왼쪽으로 당겨서, 맨 왼쪽·오른쪽 날짜에서도 달력 밖으로 나가지 않습니다.
  const tipX = tip && (((blanks + tip.day - 1) % 7) + 0.5) / 7 * 100;
  const showTip = (day, el) => setTip({ day, top: el.offsetTop });

  return (
    <div className="record">
      <div className="record-grid" role="group" aria-label={`${month}월 달력. ${today}일까지 ${studied}일 공부했고 ${streak}일 연속 공부 중이에요.`}>
        {WEEKDAYS.map((d) => <span key={d} className="record-week">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: lastDay }, (_, i) => {
          const day = i + 1;
          if (day > today) return <span key={day} className="record-day is-future">{day}</span>;
          return (
            <button
              key={day} type="button" aria-label={about(day)} aria-pressed={picked === day}
              className={`record-day lv-${levelOf(done[i] || 0)}${day === today ? " is-today" : ""}`}
              onClick={() => setPicked(picked === day ? null : day)}
              onPointerEnter={(e) => e.pointerType === "mouse" && showTip(day, e.currentTarget)}
              onPointerLeave={() => setTip(null)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && showTip(day, e.currentTarget)}
              onBlur={() => setTip(null)}
            >{day}</button>
          );
        })}
        {tip && (
          <div className="record-tip" aria-hidden="true" style={{ "--x": `${tipX}%`, "--top": `${tip.top}px` }}>
            <small>{month}월 {tip.day}일</small>
            <strong>{done[tip.day - 1] ? `할 일 ${done[tip.day - 1]}개 완료` : "완료한 할 일이 없어요"}</strong>
            {names[tip.day]?.map((t) => <span key={t}>✓ {t}</span>)}
          </div>
        )}
      </div>
      <div className="record-foot">
        <strong aria-live="polite">이번 달 {studied}일 · {streak}일 연속</strong>
        <span className="record-picked" aria-live="polite">{picked && about(picked)}</span>
      </div>
    </div>
  );
}
