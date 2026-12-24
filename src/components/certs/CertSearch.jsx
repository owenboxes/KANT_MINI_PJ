import { useRef } from "react";

// 자격증 이름 검색창 (전체 자격증 팝업에서 씀). 글자를 넣는 동안 바로 걸러져요.
// 비어 있으면 돋보기 버튼, 글자가 있으면 지우기 버튼을 보여 줍니다.
export default function CertSearch({ word, onWord }) {
  const inputRef = useRef(null);
  // 이미 걸러져 있으므로 Enter는 휴대폰 자판을 내리기만 하고, 비어 있을 때는 검색창으로 옮김
  function submit(e) {
    e.preventDefault();
    if (word) inputRef.current.blur();
    else inputRef.current.focus();
  }

  return (
    <form className="cert-search" role="search" onSubmit={submit}>
      <input
        ref={inputRef} type="text" enterKeyHint="search" autoComplete="off" aria-label="자격증 이름 검색"
        placeholder="자격증 이름 검색" value={word} onChange={(e) => onWord(e.target.value)}
      />
      {word
        ? <button type="button" className="search-button" aria-label="검색 지우기" onClick={() => { onWord(""); inputRef.current.focus(); }}>✕</button>
        : (
          <button type="submit" className="search-button is-go" aria-label="검색">
            <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="9" cy="9" r="6" /><path d="M14 14l5 5" /></svg>
          </button>
        )}
    </form>
  );
}
