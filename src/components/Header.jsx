import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigationType } from "react-router-dom";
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
  const { pathname, search } = useLocation();
  const current = readFilters(search);
  const certsTo = "/certs" + buildQuery(countFilters(current) > 0 ? current : readLastFilters());

  // 링크로 다른 화면에 오면 맨 위부터 보여 줍니다. 뒤로·앞으로 가기(POP)는 보던 위치를 지킵니다.
  const navType = useNavigationType();
  useLayoutEffect(() => {
    if (navType !== "POP") window.scrollTo(0, 0);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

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
      <Link className="logo" to="/" aria-label="DWAI 처음으로">DWAI</Link>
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
