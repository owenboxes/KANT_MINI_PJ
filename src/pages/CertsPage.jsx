import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import CertCard from "../components/CertCard.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import { FilterNone, NoResult } from "../components/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { FIELDS, readFilters, buildQuery, countFilters, filterCerts, eligibilityStatus } from "../lib/filter.js";
import "../styles/certs.css";
import "../styles/detail.css";

// v2 · certs (와이어프레임 p.2 기준):
// - 상단 제목 줄: 좌측 "추천 자격증", 우측 "결과 N개"
// - 알약형 조건 칩 바: 좌측 "내 조건" + 선택 칩, 우측 "조건 다시 고르기" (index 복귀)
// - 카드 3열 그리드, 클릭 시 상세 팝업 (닫히면 누른 카드로 포커스 복귀)
// - 조건 0개면 6개 카드 대신 FilterNone 안내
export default function CertsPage() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const raw = readFilters(search);
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const n = countFilters(filters);

  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);

  function showAll() {
    navigate("/certs" + buildQuery({ identity: "", field: [...FIELDS], edu: "" }), { replace: true });
  }
  function openCard(id, el) {
    triggerRef.current = el || null;
    setOpenId(id);
  }
  function closeCard() {
    setOpenId(null);
    const el = triggerRef.current;
    if (el && el.isConnected) el.focus({ preventScroll: true });
  }

  const chips = [];
  if (filters.identity) chips.push(filters.identity);
  filters.field.forEach((f) => chips.push(f));
  if (filters.edu) chips.push(filters.edu);

  const list = n > 0 ? filterCerts(CERTS, filters) : [];
  const openCert = openId ? findCert(openId) : null;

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
              : chips.map((label) => <span key={label} className="condition-chip">{label}</span>)}
          </div>
          <Link className="condition-reset" to="/">조건 다시 고르기</Link>
        </section>

        {n === 0 && <FilterNone />}
        {n > 0 && list.length === 0 && <NoResult onShowAll={showAll} onOpen={openCard} filters={filters} />}
        {list.length > 0 && (
          <div className="card-grid">
            {list.map((item) => <CertCard key={item.cert.id} item={item} filters={filters} onOpen={openCard} />)}
          </div>
        )}
      </main>

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={closeCard}
      />
    </>
  );
}
