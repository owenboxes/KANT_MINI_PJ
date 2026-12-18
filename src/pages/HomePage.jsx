import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import "../styles/home.css";

// 홈은 PRD에 없는 4번째 화면입니다. 팀 확인 전이라 구조만 두었고, 1차에서는 항상 index에서 시작합니다.
// 학습 기록과 로그인이 필요한 부분은 2차 후보라 자리만 두고 "준비 중"으로 표시합니다.
export default function HomePage() {
  return (
    <>
      <Header />
      <main className="home-main">
        <section className="home-hero" aria-label="인사">
          <div className="character" aria-hidden="true">캐릭터</div>
          <h1>인사말 자리</h1>
          <p>부제 문구 자리</p>
          <Link className="btn" to="/certs">시작하기</Link>
        </section>

        <section className="home-cards" aria-label="2차 후보">
          <article className="soon"><h2>학습 진도</h2><p>준비 중</p></article>
          <article className="soon"><h2>오늘 할 일</h2><p>준비 중</p></article>
          <article className="soon"><h2>다가오는 일정</h2><p>준비 중</p></article>
        </section>

        <section className="journey" aria-label="내 자격증 여정">
          <h2>내 자격증 여정</h2>
          <p className="soon-text">취득 기록은 로그인이 필요해 준비 중이에요.</p>
          <div className="journey-bar" aria-hidden="true"><span className="pot">화분</span></div>
        </section>

        <section className="browse" aria-labelledby="browse-title">
          <h2 id="browse-title">자격증 둘러보기</h2>
          <BrowseList />
        </section>
      </main>
    </>
  );
}
