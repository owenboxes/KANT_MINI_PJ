import PickerBox from "./PickerBox.jsx";

// "지난 문제": 오늘까지 열린 날 중에서 고릅니다. 한 번에 7일씩 보여요. 아직 안 열린 날은 회색이고 눌리지 않아요.
export default function DayPicker({ open, day, onPick }) {
  const until = Math.min(30, Math.ceil(open / 7) * 7); // 안 열린 날만 있는 쪽은 보여 주지 않음
  const days = Array.from({ length: until }, (_, i) => i + 1);
  return (
    <PickerBox id="practice-days" title="어느 날 문제를 풀까요?" hint="보라색은 지난 날, 노란색은 오늘이에요" items={days} perPage={7} startAt={day - 1} className="is-days">
      {(d) => (
        <button key={d} type="button" className={`practice-day${d === open ? " is-today" : ""}`} disabled={d > open} aria-pressed={d === day}
          aria-label={`${d}일차${d === open ? " 오늘" : ""}`} onClick={() => onPick(d)}>{d}</button>
      )}
    </PickerBox>
  );
}
