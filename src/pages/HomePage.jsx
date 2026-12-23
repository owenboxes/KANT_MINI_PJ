import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import FilterDialog from "../components/FilterDialog.jsx";
import HomeSamples from "../components/HomeSamples.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { buildQuery, countFilters, eligibilityStatus, filterCerts, readLastFilters, saveLastFilters } from "../lib/filter.js";
import usePopupHistory from "../lib/usePopupHistory.js";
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
// - 인사말 → 로그인 후 예시 카드 3장 → 내 자격증 여정 → 자격증 둘러보기 2열 → 확인 안내
// - 추천 자격증이 없으면: 인사말 아래에 시작하기(가제, → /)가 보임
// - 둘러보기 줄: 제목 바로 옆에 "조건 다시 고르기"(팝업, 조건이 없으면 "조건 고르기")
// - 둘러보기 목록: 관심 분야를 골랐을 때만 추천 자격증과 "추천 N개 보기"가 보이고, 아니면 "추천 자격증이 없어요"
export default function HomePage() {
  const { popup, openPopup, closePopup } = usePopupHistory();
  const openId = popup?.name === "detail" ? popup.id : null;
  const filterOpen = popup?.name === "filter";
  const triggerRef = useRef(null);
  // 이 탭에서 마지막으로 추천받은 조건. 홈 팝업에서 바꾸면 같이 저장합니다.
  const [filters, setFilters] = useState(readLastFilters);
  const resetRef = useRef(null);
  const startRef = useRef(null);

  function openCard(id, el) {
    triggerRef.current = el || null;
    openPopup({ name: "detail", id });
  }
  function closeCard() {
    closePopup();
    const el = triggerRef.current;
    if (el && el.isConnected) el.focus({ preventScroll: true });
  }

  const openCert = openId ? findCert(openId) : null;

  const picks = countFilters(filters) > 0 ? filterCerts(CERTS, filters).map((item) => item.cert) : [];
  const hasPicks = picks.length > 0;
  const fieldPicks = filters.field.length > 0 ? picks : []; // 둘러보기에는 관심 분야를 골랐을 때만 추천을 보여 줌

  function changeFilters(next) {
    setFilters(next);
    saveLastFilters(next);
  }
  function closeFilters() {
    closePopup();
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

        <HomeSamples />

        <section className="journey" aria-label="내 자격증 여정">
          <div className="journey-head">
            <h2>내 자격증 여정</h2>
            <span className="journey-note">추천받은 자격증 순서대로 이어져요 (예시)</span>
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
            <button ref={resetRef} type="button" className="condition-reset" aria-haspopup="dialog" onClick={() => openPopup({ name: "filter" })}>{hasPicks ? "조건 다시 고르기" : "조건 고르기"}</button>
            {fieldPicks.length > 0 && <Link to={"/certs" + buildQuery(filters)}>추천 {fieldPicks.length}개 보기</Link>}
          </div>
          {fieldPicks.length > 0
            ? <BrowseList items={fieldPicks} filters={filters} onOpen={openCard} />
            : <p className="browse-empty" role="status">추천 자격증이 없어요</p>}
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
