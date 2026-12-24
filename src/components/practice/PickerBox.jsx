import { useState } from "react";

// 날짜와 자격증을 고르는 상자. 한 번에 perPage개씩 보여 주고 < >로 넘깁니다.
// items: 전체 목록, startAt: 처음 보여 줄 항목의 순서(0부터), children: (항목) => 버튼
export default function PickerBox({ id, title, hint, items, perPage, startAt = 0, className = "", children }) {
  const [page, setPage] = useState(Math.floor(Math.max(0, startAt) / perPage));
  const last = Math.max(0, Math.ceil(items.length / perPage) - 1);
  const now = Math.min(page, last);

  return (
    <section id={id} className={`practice-picker ${className}`} aria-label={title}>
      <p className="practice-picker-title"><strong>{title}</strong> <span>{hint}</span></p>
      <div className="practice-picker-row">
        <button type="button" className="practice-arrow" aria-label="이전" aria-disabled={now === 0} onClick={() => now > 0 && setPage(now - 1)}><Arrow left /></button>
        <div className="practice-picker-items">{items.slice(now * perPage, (now + 1) * perPage).map(children)}</div>
        <button type="button" className="practice-arrow" aria-label="다음" aria-disabled={now === last} onClick={() => now < last && setPage(now + 1)}><Arrow /></button>
      </div>
    </section>
  );
}

function Arrow({ left = false }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={left ? "M14 4L7 11l7 7" : "M8 4l7 7-7 7"} />
    </svg>
  );
}
