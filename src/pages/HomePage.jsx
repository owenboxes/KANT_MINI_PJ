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
import ZarabomHome from "../components/ZarabomHome.jsx";

const JOURNEY_STEPS = [
  { name: "SQLD", state: "취득 (예시)", fill: 100 },
  { name: "ADsP", state: "다음에 준비", fill: 40, here: true },
  { name: "정보처리기사", state: "확인 중", fill: 0 },
  { name: "이후 후보", state: "확인 중", fill: 0 }
];

// v2 · 홈 (와이어프레임 p.4 기준):
// - 배경은 화면 전체 (scene.css), 화면 모양은 추천이 있든 없든 하나
// - 인사말 → 2차 후보 카드 3장 → 내 자격증 여정 → 자격증 둘러보기 2열 → 확인 안내
// - 추천 자격증이 없으면: 인사말 아래에 시작하기(가제, → /)가 보임
// - 추천 자격증이 있으면: 시작하기 대신 둘러보기 줄에 "조건 다시 고르기"(팝업)와 "추천 N개 보기"가 보임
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
  const hasPicks = picks.length > 0;

  function changeFilters(next) {
    setFilters(next);
    saveLastFilters(next);
  }
  function closeFilters() {
    setFilterOpen(false);
    // 조건을 모두 풀어 "조건 다시 고르기"가 사라졌으면 "시작하기"로 포커스를 보냅니다.
    const target = resetRef.current || startRef.current;
    if (target) target.focus({ preventScroll: true });
  }

  return (
    <div className="scene">
      <Header />
      <main className="home-main home-one">
        <section className="home-top" aria-label="인사">
          <div className="home-hero-sky">
            <h1>인사말 자리</h1>
            <p>부제 문구 자리</p>
            {!hasPicks && <Link ref={startRef} className="btn" to="/" state={{ skipIntro: true }}>시작하기</Link>}
          </div>
          <div className="home-hero-ground" aria-hidden="true">
            <ZarabomHome />
            <div className="home-seed-wrap">
              <div className="home-seed" />
              <div className="home-dots"><span className="on" /><span /><span /></div>
            </div>
          </div>
        </section>

        <section className="home-cards" aria-label="로그인 후 볼 수 있는 기능">
          <article className="soon">
            <div className="soon-head"><h2>학습 진도</h2><span className="soon-badge">로그인 후</span></div>
            <div className="soon-box">로그인하면 학습 진도를 볼 수 있어요</div>
          </article>
          <article className="soon">
            <div className="soon-head"><h2>오늘 할 일</h2><span className="soon-badge">로그인 후</span></div>
            <div className="soon-box">로그인하면 오늘 할 일을 볼 수 있어요</div>
          </article>
          <article className="soon">
            <div className="soon-head"><h2>다가오는 일정</h2><span className="soon-badge">로그인 후</span></div>
            <div className="soon-box">로그인하면 다가오는 시험 일정을 볼 수 있어요</div>
          </article>
        </section>

        <section className="journey" aria-label="내 자격증 여정">
          <div className="journey-head">
            <h2>내 자격증 여정</h2>
            <span className="journey-note">추천받은 자격증 순서대로 이어져요 (예시)</span>
            <button ref={resetRef} type="button" className="condition-reset" aria-haspopup="dialog" onClick={() => setFilterOpen(true)}>{hasPicks ? "조건 다시 고르기" : "조건 고르기"}</button>
          </div>
          <div className="journey-card">
            <ol className="journey-steps">
              {JOURNEY_STEPS.map((st) => (
                <li key={st.name}>
                  <div className={`journey-bar${st.fill ? "" : " is-empty"}`} style={{ "--fill": `${st.fill}%` }} aria-hidden="true">
                    {st.here && (
                      <div className="journey-actor">
                        <div className="character" />
                        <div className="pot">화분</div>
                      </div>
                    )}
                  </div>
                  <strong>{st.name}</strong>
                  <span>{st.state}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="browse" aria-labelledby="browse-title">
          <div className="browse-head">
            <h2 id="browse-title">자격증 둘러보기</h2>
            {hasPicks && (
              <>
                <Link to={"/certs" + buildQuery(filters)}>추천 {picks.length}개 보기</Link>
              </>
            )}
          </div>
          <BrowseList items={[...picks, ...CERTS.filter((c) => !picks.includes(c))]} filters={filters} pickIds={picks.map((c) => c.id)} onOpen={openCard} />
        </section>

        <footer className="home-foot">
          시작 전에 시험 주관처에서 응시 자격을 확인하세요.
        </footer>
      </main>

      <FilterDialog open={filterOpen} filters={filters} count={picks.length} onChange={changeFilters} onClose={closeFilters} />

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={closeCard}
      />
    </div>
  );
}
