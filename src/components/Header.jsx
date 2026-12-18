import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

// 공통 헤더: 로고 / 알약 메뉴(홈, 추천 자격증) / 로그인 버튼(준비 중 안내만)
export default function Header() {
  const [toast, setToast] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function onLogin() {
    setToast(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(false), 2500);
  }

  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="DWAI 처음으로">DWAI</Link>
      <nav className="pill-nav" aria-label="주요 메뉴">
        <NavLink to="/home" className={({ isActive }) => (isActive ? "on" : "")}>홈</NavLink>
        <NavLink to="/certs" className={({ isActive }) => (isActive ? "on" : "")}>추천 자격증</NavLink>
      </nav>
      <button type="button" className="login-btn" onClick={onLogin}>로그인 · 준비 중</button>
      {toast && <p className="toast" role="status">로그인 기능은 준비 중이에요.</p>}
    </header>
  );
}
