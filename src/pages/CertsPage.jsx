import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import CertCard from "../components/CertCard.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import ConditionChips from "../components/ConditionChips.jsx";
import ConditionPanel from "../components/ConditionPanel.jsx";
import CertTrends from "../components/CertTrends.jsx";
import { FilterNone, NoResult } from "../components/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { FIELDS, readFilters, buildQuery, countFilters, filterCerts, eligibilityStatus, saveLastFilters } from "../lib/filter.js";
import usePopupHistory from "../lib/usePopupHistory.js";
import "../styles/certs.css";
import "../styles/detail.css";

// v2 · certs (와이어프레임 p.2 기준):
// - 상단 제목 줄: 좌측 "추천 자격증", 우측 "결과 N개"
// - 알약형 조건 칩 바: 좌측 "내 조건" + 선택 칩, 우측 "조건 다시 고르기" (누르면 바로 밑에 선택 버튼이 펼쳐짐, 이동 없음)
// - 카드 3열 그리드, 클릭 시 상세 팝업 (닫히면 누른 카드로 포커스 복귀)
// - 조건 0개면 6개 카드 대신 FilterNone 안내
export default function CertsPage() {
  const { search, state } = useLocation();
  const navigate = useNavigate();
  const raw = readFilters(search);
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const n = countFilters(filters);

  const { popup, openPopup, closePopup } = usePopupHistory();
  const openId = popup?.name === "detail" ? popup.id : null;
  const triggerRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef(null);

  function showAll() {
    navigate("/certs" + buildQuery({ identity: "", field: [...FIELDS], edu: "" }), { replace: true });
  }
  function openCard(id, el) {
    triggerRef.current = el || null;
    openPopup({ name: "detail", id });
  }
  function closeCard() {
    closePopup();
    const el = triggerRef.current;
    if (el && el.isConnected) el.focus({ preventScroll: true });
  }

  // 안내 화면의 "조건 고르기"·"조건 바꾸기": 선택 버튼을 펼치고 첫 버튼으로 포커스와 화면을 옮깁니다.
  function showPanel() {
    flushSync(() => setPanelOpen(true));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current.querySelector("button").focus({ preventScroll: true });
    panelRef.current.parentElement.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }
  // 고를 때마다 주소의 조건만 바꿔 목록을 바로 갱신합니다. (뒤로가기 기록은 늘리지 않음)
  function changeFilters(next) {
    navigate("/certs" + buildQuery(next), { replace: true });
    saveLastFilters(next); // 모두 풀면 홈도 "추천 없음"이 되도록
  }

  const chips = [];
  if (filters.identity) chips.push(filters.identity);
  filters.field.forEach((f) => chips.push(f));
  if (filters.edu) chips.push(filters.edu);

  const list = n > 0 ? filterCerts(CERTS, filters) : [];
  const openCert = openId ? findCert(openId) : null;

  // 추천 결과가 있으면 조건을 기억해 둡니다. (홈 화면이 추천이 있는지 알 수 있게)
  useEffect(() => {
    if (list.length > 0) saveLastFilters(filters);
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Header />
      <main className="certs-main">
        <div className="certs-top">
          <h1>추천 자격증</h1>
          {n > 0 && <p className="result-count" aria-live="polite">결과 {list.length}개</p>}
        </div>

        <section className="condition-bar" aria-label="선택한 조건">
          <div className="condition-chips">
            <span className="condition-label">내 조건</span>
            {chips.length === 0
              ? <span className="condition-empty">선택된 조건 없음</span>
              : <ConditionChips filters={filters} />}
          </div>
          <button type="button" className="condition-reset" aria-expanded={panelOpen} aria-controls="condition-panel" onClick={() => setPanelOpen(!panelOpen)}>
            {panelOpen ? <>접기&nbsp;<span aria-hidden="true">▴</span></> : "조건 다시 고르기"}
          </button>
          <ConditionPanel id="condition-panel" open={panelOpen} filters={filters} onChange={changeFilters} panelRef={panelRef} />
        </section>

        {n === 0 && <FilterNone onPickFilters={showPanel} />}
        {n > 0 && list.length === 0 && <NoResult onPickFilters={showPanel} onShowAll={showAll} onOpen={openCard} filters={filters} />}
        {list.length > 0 && (
          <div className={`card-grid${state?.fromSetup ? " is-intro" : ""}`}>
            {list.map((item) => <CertCard key={item.cert.id} item={item} filters={filters} onOpen={openCard} />)}
          </div>
        )}
        {list.length > 0 && <CertTrends />}
      </main>

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={closeCard}
      />
    </>
  );
}
