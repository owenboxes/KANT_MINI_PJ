import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/common/Header.jsx";
import DetailDialog from "../components/common/DetailDialog.jsx";
import HomeSamples from "../components/home/HomeSamples.jsx"; // 영성 12/23 feature(FE): 로그인 후 예시 카드
import { findCert } from "../data/certs.js";
import { buildQuery, countFilters, eligibilityStatus } from "../lib/filter.js";
import { readLastFilters } from "../lib/lastFilters.js";
import useUser from "../lib/useUser.js";
import PotWalker from "../components/character/PotWalker.jsx";
import { journeySteps } from "../lib/journey.js";
import { pickedIds, recommend } from "../lib/myCerts.js";
import useMyCerts from "../lib/useMyCerts.js";
import "../styles/scene.css";
import "../styles/home.css";
import "../styles/certs.css";
import "../styles/detail.css";
import ZarabomHome from "../components/character/ZarabomHome.jsx";

// v2 · 홈 (와이어프레임 p.4 기준):
// - 배경은 화면 전체 (scene.css), 화면 모양은 추천이 있든 없든 하나
// - 인사말 → 로그인 후 예시 카드 3장 → 내 자격증 여정 → 확인 안내 (12/23 자격증 둘러보기 판은 뺌)
// - 추천 자격증이 없으면: 인사말 아래에 "조건 고르기"가 보임 (→ 추천 목록에서 조건 칸이 펼쳐짐)
// - 조건을 하나도 안 골랐으면(건너뛰기): 제목·부제목이 첫 시작용 문구로 바뀜
// - 여정 판 제목 줄 오른쪽: "조건 다시 고르기"(→ 추천 목록에서 조건 칸이 펼쳐짐)와, 추천이 있으면 "추천 N개 보기"
export default function HomePage() {
  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);
  // 이 탭에서 마지막으로 추천받은 조건
  const [filters] = useState(readLastFilters);
  const { ownedCerts } = useUser(); // 취득한 자격증 id (로그인하지 않았으면 빈 목록)
  const navigate = useNavigate();

  // 아이폰 주소창 뒤 배경: 맨 위에서는 하늘색(밤은 남색), 내려가면 페이지 아래쪽 색으로 바꿔요. (색은 theme.css)
  useEffect(() => {
    const mark = () => document.body.toggleAttribute("data-scrolled", window.scrollY > 120);
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => {
      window.removeEventListener("scroll", mark);
      document.body.removeAttribute("data-scrolled");
    };
  }, []);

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

  // 추천 목록(/certs)에 보이는 것과 같은 개수: 응시 가능한 추천 - 뺀 것 + 직접 추가한 것
  // ownedCerts를 넘기면 취득한 자격증이 빠져요. 규칙은 filter.js·myCerts.js에 있어요 (PRD_2차.md "기능 2", B2)
  const { my } = useMyCerts();
  const picks = countFilters(filters) > 0
    ? pickedIds(recommend(filters, ownedCerts).ready.map((item) => item.cert.id), my, buildQuery(filters), ownedCerts)
    : [];
  const hasPicks = picks.length > 0;
  const noFilters = countFilters(filters) === 0; // 질문을 건너뛰어 고른 조건이 없음
  const steps = journeySteps(picks, my.added, filters, ownedCerts); // 추천 자격증 화면과 같은 자격증·같은 순서

  // "조건 고르기"·"조건 다시 고르기": 조건을 골랐든 안 골랐든 추천 목록으로 가서 조건 칸을 펼친 채로 보여 줘요.
  function goPickFilters() {
    navigate("/certs", { state: { openFilter: true } });
  }

  return (
    <div className="scene">
      <Header />
      <main className="home-main home-one">
        <section className="home-top" aria-label="인사">
          <div className="home-hero-sky">
            <h1>{noFilters ? "이제부터 저랑 같이 시작해볼까요?" : "오늘도 차근차근 시작해볼까요?"}</h1>
            <p>내게 맞는 IT 자격증부터, 합격 추천 방향을 {noFilters ? "도와드릴게요" : "안내해드렸어요"}</p>
            {!hasPicks && <button type="button" className="btn" onClick={goPickFilters}>조건 고르기</button>}
          </div>
          <div className="home-hero-ground" aria-hidden="true">
            <ZarabomHome />
            <div className="home-seed-wrap">
              <div className="home-seed" />
              <div className="home-dots"><span className="on" /><span /><span /></div>
            </div>
          </div>
        </section>

        {/* 여정의 첫 칸("먼저 준비해요")과 같은 자격증의 시험 일정을 보여 줌 */}
        <HomeSamples first={hasPicks ? steps[0] : null} picks={picks} />

        <section className="journey" aria-label="내 자격증 여정">
          <div className="journey-head">
            <h2>내 자격증 여정</h2>
            <span className="journey-note">{hasPicks ? "추천 자격증에 담은 순서대로 이어져요 (진행 정도는 예시)" : "추천 자격증에 담으면 여기에 이어져요"}</span>
            <button type="button" className="condition-reset" onClick={goPickFilters}>{hasPicks ? "조건 다시 고르기" : "조건 고르기"}</button>
            {hasPicks && <Link className="journey-more" to="/certs" state={{ fromHome: true }}>추천 {picks.length}개 보기</Link>}
          </div>
          <div className="journey-card">
            <ol className="journey-steps" style={{ "--cols": Math.min(4, steps.length), "--cols-sm": Math.min(2, steps.length) }}>
              {steps.map((st) => (
                <li key={st.id}>
                  <div className={`journey-bar${st.empty ? " is-empty" : ""}`} style={{ "--fill": `${st.fill}%` }} aria-hidden="true">
                    {st.here && <PotWalker />}
                  </div>
                  <strong>{st.name}</strong>
                  <span>{st.state}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>


        <footer className="home-foot">
          시작 전에 시험 주관처에서 응시 자격을 확인하세요.
        </footer>
      </main>


      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters, ownedCerts) : ""}
        onClose={closeCard}
      />
    </div>
  );
}
