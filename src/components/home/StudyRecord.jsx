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

// 한 달 공부 기록 (깃허브 잔디처럼 많이 한 날일수록 진하게)
export default function StudyRecord({ record }) {
  const { year, month, today, done } = record;
  const blanks = new Date(year, month - 1, 1).getDay();
  const lastDay = new Date(year, month, 0).getDate();
  const studied = done.filter((n) => n > 0).length;
  const streak = streakOf(done);

  return (
    <div className="record">
      <div className="record-grid" role="img" aria-label={`${month}월 달력. ${today}일까지 ${studied}일 공부했고 ${streak}일 연속 공부 중이에요.`}>
        {WEEKDAYS.map((d) => <span key={d} className="record-week">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: lastDay }, (_, i) => {
          const day = i + 1;
          const state = day > today ? "is-future" : `lv-${levelOf(done[i] || 0)}`;
          return <span key={day} className={`record-day ${state}${day === today ? " is-today" : ""}`}>{day}</span>;
        })}
      </div>
      <div className="record-foot">
        <strong aria-live="polite">이번 달 {studied}일 · {streak}일 연속</strong>
        <span className="record-legend" aria-hidden="true">
          적음 <i className="lv-1" /><i className="lv-2" /><i className="lv-3" /> 많음
        </span>
      </div>
    </div>
  );
}
