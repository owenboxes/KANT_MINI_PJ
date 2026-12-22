import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import FilterDialog from "../components/FilterDialog.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { buildQuery, countFilters, eligibilityStatus, filterCerts, readLastFilters, saveLastFilters } from "../lib/filter.js";
import "../styles/scene.css";
import "../styles/home.css";
import "../styles/certs.css";
import "../styles/detail.css";

const JOURNEY_STEPS = [
  { name: "SQLD", state: "취득 (예시)" },
  { name: "ADsP", state: "다음에 준비" },
  { name: "정보처리기사", state: "확인 중" },
  { name: "이후 후보", state: "확인 중" }
];

// v2 · 홈 (와이어프레임 p.4 기준):
// - 배경은 화면 전체 (scene.css)
// - 추천 자격증이 없으면: 인사말 + 시작하기(가제, → /) + 캐릭터·씨앗만 (index로 가는 길은 이때만)
// - 추천 자격증이 있으면: 인사말 + 2차 후보 카드 3장 + 여정 + 추천·둘러보기 목록을 한 화면에.
//   조건은 index로 가지 않고 홈에서 팝업으로 바꿈
export default function HomePage() {
  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);
  // 이 탭에서 마지막으로 추천받은 조건. 홈 팝업에서 바꾸면 같이 저장합니다.
  const [filters, setFilters] = useState(readLastFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const resetRef = useRef(null);
  const startRef = useRef(null);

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

  const picks = countFilters(filters) > 0 ? filterCerts(CERTS, filters).map((item) => item.cert) : [];
  const others = CERTS.filter((c) => !picks.includes(c));

  function changeFilters(next) {
    setFilters(next);
    saveLastFilters(next);
  }
  function closeFilters() {
    setFilterOpen(false);
    // 조건을 모두 풀어 시작 화면으로 바뀌었으면 "시작하기"로 포커스를 보냅니다.
    const target = resetRef.current || startRef.current;
    if (target) target.focus({ preventScroll: true });
  }

  return (
    <div className="scene">
      <Header />
      {picks.length === 0 ? (
        <main className="home-start">
          <section className="home-hero-sky" aria-label="인사">
            <h1>인사말 자리</h1>
            <p>부제 문구 자리</p>
            <Link ref={startRef} className="btn" to="/">시작하기</Link>
          </section>
          <div className="home-hero-ground" aria-hidden="true">
            <div className="character">캐릭터</div>
            <div className="home-seed-wrap">
              <div className="home-seed" />
            </div>
          </div>
        </main>
      ) : (
        <main className="home-main home-one">
          <section className="home-hero-sky" aria-label="인사">
            <h1>인사말 자리</h1>
            <p>부제 문구 자리</p>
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

          <section className="browse" aria-label="자격증 목록">
            <div className="browse-head">
              <h2>추천 자격증 {picks.length}개</h2>
              <button ref={resetRef} type="button" className="condition-reset" aria-haspopup="dialog" onClick={() => setFilterOpen(true)}>조건 다시 고르기</button>
              <Link to={"/certs" + buildQuery(filters)}>목록 보기</Link>
            </div>
            <BrowseList items={picks} filters={filters} onOpen={openCard} />
            {others.length > 0 && (
              <>
                <h2>자격증 둘러보기</h2>
                <BrowseList items={others} filters={filters} onOpen={openCard} />
              </>
            )}
          </section>

          <footer className="home-foot">
            시작 전에 시험 주관처에서 응시 자격을 확인하세요.
          </footer>
        </main>
      )}

      <FilterDialog open={filterOpen} filters={filters} count={picks.length} onChange={changeFilters} onClose={closeFilters} />

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={closeCard}
      />
    </div>
  );
}
