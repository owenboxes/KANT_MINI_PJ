const DAY_MS = 24 * 60 * 60 * 1000;

// 남은 날을 셉니다. 연·월·일 숫자만 써서 컴퓨터의 시간대가 달라도 하루가 밀리지 않습니다.
function dDayOf(today, year, month, day) {
  const left = (Date.UTC(year, month - 1, day) - Date.UTC(today.year, today.month - 1, today.today)) / DAY_MS;
  return left === 0 ? "D-day" : `D-${left}`;
}

// 다가오는 일정 (세로 선에 점을 찍어 순서대로 보여 주는 타임라인)
// items는 가까운 날짜부터 들어옵니다. 첫 항목이 가장 가까운 일정이라 노란색으로 보여 줍니다.
export default function UpcomingSchedule({ items, today }) {
  return (
    <ol className="timeline">
      {items.map(({ date, title, note }) => {
        const [year, month, day] = date.split("-").map(Number);
        return (
          <li key={`${date}-${title}`}>
            <span className="timeline-when"><time dateTime={date}>{month}월 {day}일</time> · {dDayOf(today, year, month, day)}</span>
            <strong>{title}</strong>
            <small>{note}</small>
          </li>
        );
      })}
    </ol>
  );
}
