import { Link } from "react-router-dom";
import AccountButton from "./AccountButton.jsx";
import PillNav from "./PillNav.jsx";
import useUser from "../../lib/useUser.js";
import ddajagoWord from "../../assets/ddajago-font.svg"; // 태호 12/23 글자 로고

// 공통 헤더 (와이어프레임 v2 기준):
// - index(minimal=true): 로고 + 로그인 버튼만 표시 (p.1)
// - home/certs/detail(minimal=false): 로고 + 알약 메뉴(홈, 추천 자격증, 연습 문제) + 로그인 버튼 (p.2~4)
export default function Header({ minimal = false }) {
  const signedIn = useUser().status === "in"; // 로그인했으면 로고를 눌러도 질문이 아니라 홈으로
  return (
    <header className={`site-header${minimal ? " is-minimal" : ""}`}>
      <Link className="logo" to={signedIn ? "/home" : "/"} aria-label={signedIn ? "따자go 홈으로" : "따자go 처음으로"}><img className="logo-word" src={ddajagoWord} width="2544" height="1077" alt="" /></Link>
      {!minimal && <PillNav />}
      <AccountButton />
    </header>
  );
}
