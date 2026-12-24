import { useEffect, useRef, useState } from "react";
import { SORTS } from "../../lib/certTools.js";

// 추천 목록의 필터(정렬) 버튼과 이름 검색창 (와이어프레임 1, 1-1, 3번)
// - 넓은 화면: 제목 줄 오른쪽. 필터 버튼을 누르면 아래에 선택지가 펼쳐지고, 고르면 닫혀요
// - 휴대폰: 검색창과 정렬 칸을 한 줄에 (certs.css에서 버튼 대신 select를 보여 줌)
export default function CertTools({ word, onWord, sort, onSort }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const inputRef = useRef(null);
  const now = SORTS.find((s) => s.id === sort);

  // 바깥을 누르거나 Tab 키로 벗어나거나 Esc를 누르면 닫음
  useEffect(() => {
    if (!open) return undefined;
    const outside = (e) => { if (!boxRef.current.contains(e.target)) setOpen(false); };
    const escape = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function pick(id) {
    onSort(id);
    setOpen(false);
    buttonRef.current.focus();
  }
  // 글자를 넣는 동안 바로 걸러지므로, 검색 버튼과 Enter는 휴대폰 자판을 내리거나 검색창으로 옮기기만 함
  function submit(e) {
    e.preventDefault();
    if (word) inputRef.current.blur();
    else inputRef.current.focus();
  }

  return (
    <div className="cert-tools">
      <div className="sort-box" ref={boxRef}>
        <button ref={buttonRef} type="button" className="sort-button" aria-expanded={open} aria-controls="sort-menu" onClick={() => setOpen(!open)}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4h14M5 9h8M7.5 14h3" /></svg>
          <span><strong>필터</strong> · {now.label}</span>
          <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
        <div id="sort-menu" className="sort-menu" role="group" aria-label="정렬 순서" hidden={!open}>
          {SORTS.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === sort} onClick={() => pick(s.id)}>
              {s.label}{s.id === sort && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      </div>
      <form className="cert-search" role="search" onSubmit={submit}>
        <input
          ref={inputRef} type="text" enterKeyHint="search" autoComplete="off" aria-label="자격증 이름 검색"
          placeholder="자격증 이름 검색" value={word} onChange={(e) => onWord(e.target.value)}
        />
        <button type="submit" className="search-go" aria-label="검색">
          <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="9" cy="9" r="6" /><path d="M14 14l5 5" /></svg>
        </button>
        {word && <button type="button" className="search-clear" aria-label="검색 지우기" onClick={() => { onWord(""); inputRef.current.focus(); }}>✕</button>}
      </form>
      <select className="sort-select" aria-label="정렬 순서" value={sort} onChange={(e) => onSort(e.target.value)}>
        {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
    </div>
  );
}
