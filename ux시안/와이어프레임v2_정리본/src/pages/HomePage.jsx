import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import { findCert } from "../data/certs.js";
import { eligibilityStatus } from "../lib/filter.js";
import "../styles/home.css";
import "../styles/certs.css";
import "../styles/detail.css";

const EMPTY_FILTERS = { identity: "", field: [], edu: "" };

const JOURNEY_STEPS = [
  { name: "SQLD", state: "취득 (예시)" },
  { name: "ADsP", state: "다음에 준비" },
  { name: "정보처리기사", state: "확인 중" },
  { name: "이후 후보", state: "확인 중" }
];

// v2 · 홈 (와이어프레임 p.4 기준):
// - 풍경 + 중앙 인사말 + 시작하기(→ /) + 캐릭터·씨앗
// - 2차 후보 카드 3장(학습 진도 · 오늘 할 일 · 다가오는 일정)
// - 내 자격증 여정 바 (2차 후보 예시)
// - 자격증 둘러보기 2열 목록 (누르면 상세 팝업) + 하단 확인 안내
export default function HomePage() {
  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);

  function openCard(id, el) {
    triggerRef.current = el || null;
    setOpenId(id);
  }
  function closeCard() {
    setOpenId(null);
    const el = triggerRef.current;
    if (el && el.isConnected) el.focus({ preventScroll: true });
  }

  const openCert = openId ? findCert(openId) : null;

  return (
    <>
      <Header />
      <main className="home-main">
        <section className="home-hero" aria-label="인사">
          <div className="home-hero-sky">
            <h1>인사말 자리</h1>
            <p>부제 문구 자리</p>
            <Link className="btn" to="/">시작하기</Link>
          </div>
          <div className="home-hero-ground" aria-hidden="true">
            <div className="character">캐릭터</div>
            <div className="home-seed-wrap">
              <div className="home-seed" />
              <div className="home-dots"><span className="on" /><span /><span /></div>
            </div>
          </div>
        </section>

        <section className="home-cards" aria-label="2차 후보">
          <article className="soon">
            <div className="soon-head"><h2>학습 진도</h2><span className="soon-badge">2차 후보</span></div>
            <div className="soon-box">진도 그래프 자리</div>
          </article>
          <article className="soon">
            <div className="soon-head"><h2>오늘 할 일</h2><span className="soon-badge">2차 후보</span></div>
            <div className="soon-box">할 일 목록 자리</div>
          </article>
          <article className="soon">
            <div className="soon-head"><h2>다가오는 일정</h2><span className="soon-badge">2차 후보</span></div>
            <div className="soon-box">일정 행 자리</div>
          </article>
        </section>

        <section className="journey" aria-label="내 자격증 여정">
          <div className="journey-head">
            <h2>내 자격증 여정</h2>
            <span className="journey-note">추천 자격증과 연동 (예시)</span>
          </div>
          <div className="journey-card">
            <div className="journey-bar" aria-hidden="true">
              <span className="journey-actor">
                <span className="character" />
                <span className="pot">화분</span>
              </span>
            </div>
            <ol className="journey-steps">
              {JOURNEY_STEPS.map((st) => (
                <li key={st.name}>
                  <strong>{st.name}</strong>
                  <span>{st.state}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="browse" aria-labelledby="browse-title">
          <h2 id="browse-title">자격증 둘러보기</h2>
          <BrowseList onOpen={openCard} />
        </section>

        <footer className="home-foot">
          시작 전에 시험 주관처에서 응시 자격을 확인하세요.
        </footer>
      </main>

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, EMPTY_FILTERS) : ""}
        onClose={closeCard}
      />
    </>
  );
}
