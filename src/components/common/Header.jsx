import { Link, NavLink } from "react-router-dom";
import AccountButton from "./AccountButton.jsx";
import ddajagoWord from "../../assets/ddajago-font.svg"; // 태호 12/23 글자 로고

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
// - index(minimal=true): 로고 + 로그인 버튼만 표시 (p.1)
// - home/certs/detail(minimal=false): 로고 + 알약 메뉴(홈, 추천 자격증, 연습 문제) + 로그인 버튼 (p.2~4)
export default function Header({ minimal = false }) {
  return (
    <header className={`site-header${minimal ? " is-minimal" : ""}`}>
      <Link className="logo" to="/" aria-label="따자go 처음으로"><img className="logo-word" src={ddajagoWord} width="2544" height="1077" alt="" /></Link>
      {!minimal && (
        <nav className="pill-nav" aria-label="주요 메뉴">
          <NavLink to="/home" className={({ isActive }) => (isActive ? "on" : "")}>{navLabel("홈")}</NavLink>
          <NavLink to="/certs" className={({ isActive }) => (isActive ? "on" : "")}>{navLabel("추천 자격증")}</NavLink>
          <NavLink to="/practice" className={({ isActive }) => (isActive ? "on" : "")}>{navLabel("연습 문제")}</NavLink>
        </nav>
      )}
      <AccountButton />
    </header>
  );
}
