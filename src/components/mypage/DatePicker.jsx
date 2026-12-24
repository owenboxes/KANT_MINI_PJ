import { useEffect, useRef, useState } from "react";
import { FIRST_DAY, dateText, todayText } from "../../lib/stickers.js";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const PER_YEARS = 12; // 한 번에 보이는 연도 수
const FIRST_YEAR = Number(FIRST_DAY.slice(0, 4));

const two = (n) => String(n).padStart(2, "0");
const toText = (y, m, d) => `${y}-${two(m)}-${two(d)}`;
const split = (text) => text.split("-").map(Number);

function Chevron({ path, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}

// 날짜 고르기. 칸을 누르면 아래에 달력이 열립니다. (브라우저마다 모양이 다른 기본 달력 대신 씀)
// - 위의 "2026년 11월"을 누르면 연도 → 월을 골라서 오래전 날짜도 빨리 찾아요.
// - 오늘보다 뒤의 날짜는 고를 수 없어요. 키보드는 방향키로 날짜를 옮겨요.
// value: "2026-11-20", 고르지 않았으면 ""
export default function DatePicker({ labelId, value, onChange, disabled }) {
  const today = todayText();
  const [ty, tm] = split(today);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState("day"); // "day" 날짜 / "year" 연도 / "month" 월
  const [[year, month], setMonth] = useState(() => split(value || today).slice(0, 2));
  const [top, setTop] = useState(ty); // 연도 화면의 가장 큰 연도
  const [focusDay, setFocusDay] = useState(""); // 방향키로 옮겨 간 날짜
  const days = useRef(null);

  useEffect(() => {
    if (focusDay) days.current?.querySelector(`[data-day="${focusDay}"]`)?.focus();
  }, [focusDay]);

  const isDay = view === "day";
  const isYear = view === "year";
  const now = year * 12 + month;

  function openYears() {
    setTop(ty - Math.floor((ty - year) / PER_YEARS) * PER_YEARS);
    setView("year");
  }
  function move(step) {
    setFocusDay("");
    if (isYear) setTop(top + step * PER_YEARS);
    else if (isDay) setMonth([Math.floor((now - 1 + step) / 12), ((now - 1 + step) % 12) + 1]);
    else setMonth([year + step, month]);
  }
  const noPrev = isDay ? now <= FIRST_YEAR * 12 + 1 : isYear ? top - PER_YEARS < FIRST_YEAR : year <= FIRST_YEAR;
  const noNext = isDay ? now >= ty * 12 + tm : isYear ? top >= ty : year >= ty;
  const unit = isDay ? "달" : isYear ? "연도들" : "해";

  function onKeyDown(e) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const from = e.target.dataset.day;
    if (!step || !from) return;
    e.preventDefault();
    const [y, m, d] = split(from);
    const next = new Date(y, m - 1, d + step);
    const text = toText(next.getFullYear(), next.getMonth() + 1, next.getDate());
    if (text > today || text < FIRST_DAY) return;
    setMonth([next.getFullYear(), next.getMonth() + 1]);
    setFocusDay(text);
  }

  const blanks = new Date(year, month - 1, 1).getDay();
  const lastDay = new Date(year, month, 0).getDate();
  const inMonth = (text) => text.startsWith(`${year}-${two(month)}-`);
  // Tab 키로는 날짜 하나에만 멈추고, 나머지는 방향키로 옮김
  const tabDay = [focusDay, value, today].find((text) => text && inMonth(text)) || toText(year, month, 1);

  return (
    <div className="mypage-picker">
      <button type="button" className="mypage-picker-field" aria-expanded={open && !disabled} aria-describedby={labelId} disabled={disabled} onClick={() => { setOpen(!open); setView("day"); }}>
        <span className={value ? "" : "is-empty"}>{value ? dateText(value) : "날짜를 골라 주세요"}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 10.5h16M8 3.5v4M16 3.5v4" /></svg>
      </button>

      {open && !disabled && (
        <div className="mypage-cal" role="group" aria-label="달력">
          <div className="mypage-cal-head">
            <button type="button" aria-label={`이전 ${unit}`} aria-disabled={noPrev} onClick={() => !noPrev && move(-1)}><Chevron path="M15 5l-7 7 7 7" /></button>
            {isYear
              ? <strong aria-live="polite">{top - PER_YEARS + 1} ~ {top}년</strong>
              : (
                <button type="button" className="mypage-cal-title" onClick={openYears}>
                  <span aria-live="polite">{isDay ? `${year}년 ${month}월` : `${year}년`}</span><Chevron size={14} path="M5 9l7 7 7-7" />
                </button>
              )}
            <button type="button" aria-label={`다음 ${unit}`} aria-disabled={noNext} onClick={() => !noNext && move(1)}><Chevron path="M9 5l7 7-7 7" /></button>
          </div>

          {isDay ? (
            <div className="mypage-cal-days" ref={days} onKeyDown={onKeyDown}>
              {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
              {Array.from({ length: lastDay }, (_, i) => {
                const text = toText(year, month, i + 1);
                return (
                  <button
                    key={text} type="button" data-day={text} style={i === 0 ? { gridColumnStart: blanks + 1 } : undefined}
                    className={text === today ? "is-today" : ""} aria-label={`${month}월 ${i + 1}일${text === today ? ", 오늘" : ""}`} aria-pressed={text === value}
                    disabled={text > today} tabIndex={text === tabDay ? 0 : -1} onClick={() => { setFocusDay(""); onChange(text); }}
                  ><i>{i + 1}</i></button>
                );
              })}
            </div>
          ) : (
            <div className="mypage-cal-grid">
              {isYear
                ? Array.from({ length: PER_YEARS }, (_, i) => top - i).map((y) => (
                  <button key={y} type="button" aria-pressed={y === year} disabled={y < FIRST_YEAR} onClick={() => { setMonth([y, month]); setView("month"); }}>{y}년</button>
                ))
                : Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
                  const later = year * 12 + m > ty * 12 + tm;
                  return <button key={m} type="button" aria-pressed={m === month && !later} disabled={later} onClick={() => { setMonth([year, m]); setView("day"); }}>{m}월</button>;
                })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
