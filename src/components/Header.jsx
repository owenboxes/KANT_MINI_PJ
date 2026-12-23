import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import ddajagoWord from "../assets/ddajago-font.svg"; // 태호 12/23 글자 로고
import { buildQuery, countFilters, readFilters, readLastFilters } from "../lib/filter.js";

// 지금 있는 메뉴에는 색 없이도 알 수 있게 ✓ 기호를 붙입니다. (aria-current="page"는 NavLink가 넣어 줌)
function navLabel(text) {
  return ({ isActive }) => (
    <>
      {isActive && <span aria-hidden="true">✓ </span>}
      {text}
    </>
  );
}

// 공통 헤더 (와이어프레임 v2 기준):
// - index(minimal=true): 로고 + "로그인 · 준비 중"만 표시 (p.1)
// - home/certs/detail(minimal=false): 로고 + 알약 메뉴(홈, 추천 자격증) + "로그인 · 준비 중" (p.2~4)
export default function Header({ minimal = false }) {
  const [toast, setToast] = useState(false);
  const timer = useRef(null);

  // "추천 자격증" 메뉴는 지금 조건(주소) 또는 마지막 조건을 가지고 갑니다. (홈과 목록의 조건이 어긋나지 않게)
  const { search } = useLocation();
  const current = readFilters(search);
  const certsTo = "/certs" + buildQuery(countFilters(current) > 0 ? current : readLastFilters());

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!toast) return undefined;
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (document.querySelector("dialog[open]")) return;
      clearTimeout(timer.current);
      setToast(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toast]);

  function onLogin() {
    setToast(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(false), 2500);
  }

  return (
    <header className={`site-header${minimal ? " is-minimal" : ""}`}>
      <Link className="logo" to="/home" aria-label="ddajago 홈으로"><img className="logo-word" src={ddajagoWord} alt="" /></Link>
      {!minimal && (
        <nav className="pill-nav" aria-label="주요 메뉴">
          <NavLink to="/home" className={({ isActive }) => (isActive ? "on" : "")}>{navLabel("홈")}</NavLink>
          <NavLink to={certsTo} className={({ isActive }) => (isActive ? "on" : "")}>{navLabel("추천 자격증")}</NavLink>
        </nav>
      )}
      <button type="button" className="login-btn" onClick={onLogin}>로그인</button>
      {toast && <p className="toast" role="status" aria-live="polite">로그인 기능은 준비 중이에요.</p>}
    </header>
  );
}
