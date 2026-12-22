import { useRef, useState, useEffect } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import Header from "../components/Header.jsx";
import FilterBar from "../components/FilterBar.jsx";
import CertCard from "../components/CertCard.jsx";
import CertTable from "../components/CertTable.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import { FilterNone, NoResult } from "../components/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { FIELDS, readFilters, buildQuery, countFilters, filterCerts, eligibilityStatus } from "../lib/filter.js";

// 상세 이동 시 스크롤·항목·보기 방식을 메모리에만 기록하고, 복원 직후 초기화합니다.
let savedScrollY = null;
let savedCertId = null;
let savedView = null;

export default function CertsPage() {
  const location = useLocation();
  const navType = useNavigationType();
  const { search } = location;
  const navigate = useNavigate();
  const raw = readFilters(search);
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const n = countFilters(filters);
  const hasField = filters.field.length > 0;
  const shouldRestore = Boolean(savedCertId) && (Boolean(location.state && location.state.fromDetail) || navType === "POP");

  const [barOpen, setBarOpen] = useState(!hasField);
  const [viewMode, setViewMode] = useState(() => (shouldRestore && savedView ? savedView : "card"));
  const [undoInfo, setUndoInfo] = useState(null);
  const [openId, setOpenId] = useState(null);
  const selectRef = useRef(null);
  const toggleRef = useRef(null);
  const summaryRef = useRef(null);
  const triggerRef = useRef(null);
  const focusAfter = useRef(null);

  useEffect(() => { if (!hasField) setBarOpen(true); }, [hasField]);

  // back-link(fromDetail) 또는 브라우저 뒤로가기(POP)로 돌아오면 위치·포커스를 복원하고 저장값을 비웁니다.
  useEffect(() => {
    if (!shouldRestore) return;
    const y = savedScrollY;
    const cid = savedCertId;
    savedScrollY = null;
    savedCertId = null;
    savedView = null;
    if (y !== null) window.scrollTo(0, y);
    if (cid) {
      const el = document.querySelector(`[data-cert-id="${cid}"]`);
      if (el) el.focus({ preventScroll: true });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (focusAfter.current === null) return;
    const i = focusAfter.current;
    focusAfter.current = null;
    const buttons = summaryRef.current ? summaryRef.current.querySelectorAll("button") : [];
    if (buttons.length) buttons[Math.min(i, buttons.length - 1)].focus();
    else if (toggleRef.current) toggleRef.current.focus();
  }, [search]);

  function changeFilters(next, keepUndo = false) {
    if (!keepUndo) setUndoInfo(null);
    navigate("/certs" + buildQuery(next), { replace: true });
  }
  function openBar() {
    setBarOpen(true);
    setTimeout(() => selectRef.current && selectRef.current.focus(), 0);
  }
  function showAll() {
    changeFilters({ identity: "", field: [...FIELDS], edu: "" });
  }
  function openCard(id, el) {
    triggerRef.current = el || null;
    savedScrollY = window.scrollY;
    savedCertId = id;
    savedView = viewMode;
    setOpenId(id);
  }
  function closeCard() {
    setOpenId(null);
    const el = triggerRef.current;
    if (el && el.isConnected) el.focus({ preventScroll: true });
  }

  const applied = [];
  if (filters.identity) applied.push({ name: filters.identity, next: { ...filters, identity: "" } });
  filters.field.forEach((f) => applied.push({ name: f, next: { ...filters, field: filters.field.filter((x) => x !== f) } }));
  if (filters.edu) applied.push({ name: filters.edu, next: { ...filters, edu: "" } });
  function removeFilter(i) {
    focusAfter.current = i;
    setUndoInfo({ label: `"${applied[i].name}" 조건을 해제했어요.`, prev: filters });
    changeFilters(applied[i].next, true);
  }
  function undoLast() {
    if (!undoInfo) return;
    const prev = undoInfo.prev;
    setUndoInfo(null);
    navigate("/certs" + buildQuery(prev), { replace: true });
    if (toggleRef.current) toggleRef.current.focus();
  }

  const list = hasField ? filterCerts(CERTS, filters) : [];
  const openCert = openId ? findCert(openId) : null;
  const openDetailTo = openCert ? `/detail${buildQuery(filters, { id: openCert.id })}` : "";

  return (
    <>
      <Header />
      <main className="certs-main">
        <div className="certs-top">
          <h1>추천 자격증</h1>
          <button
            ref={toggleRef}
            type="button"
            className="my-filter-btn"
            aria-expanded={barOpen}
            aria-controls="filter-bar"
            onClick={() => setBarOpen(!barOpen)}
          >
            내 조건 {n} <span aria-hidden="true">{barOpen ? "▴" : "▾"}</span>
          </button>
        </div>

        <div className="applied-filters" ref={summaryRef}>
          {applied.length === 0
            ? <p>적용된 조건 없음</p>
            : applied.map((a, i) => (
              <button key={a.name} type="button" aria-label={`${a.name} 조건 해제`} onClick={() => removeFilter(i)}>
                <span aria-hidden="true">✓ </span>{a.name}<span aria-hidden="true"> ✕</span>
              </button>
            ))}
        </div>

        {undoInfo && (
          <p className="undo-bar" role="status" aria-live="polite">
            {undoInfo.label}{" "}
            <button type="button" onClick={undoLast}>되돌리기</button>{" "}
            <button type="button" onClick={() => setUndoInfo(null)}>닫기</button>
          </p>
        )}

        {barOpen && (
          <FilterBar
            filters={filters}
            onChange={changeFilters}
            onApply={() => hasField && setBarOpen(false)}
            selectRef={selectRef}
          />
        )}

        {!hasField && <FilterNone onPick={openBar} />}
        {hasField && <p className="result-count" aria-live="polite">결과 {list.length}개</p>}
        {list.length > 0 && (
          <div className="view-switch" role="group" aria-label="목록 보기 방식">
            <button type="button" aria-pressed={viewMode === "card"} onClick={() => setViewMode("card")}>
              {viewMode === "card" && <span aria-hidden="true">✓ </span>}카드 보기
            </button>{" "}
            <button type="button" aria-pressed={viewMode === "table"} onClick={() => setViewMode("table")}>
              {viewMode === "table" && <span aria-hidden="true">✓ </span>}표로 비교
            </button>
          </div>
        )}
        {hasField && list.length === 0 && <NoResult onChange={openBar} onShowAll={showAll} onOpen={openCard} filters={filters} />}
        {list.length > 0 && viewMode === "card" && (
          <div className="card-grid">
            {list.map((item) => <CertCard key={item.cert.id} item={item} filters={filters} onOpen={openCard} />)}
          </div>
        )}
        {list.length > 0 && viewMode === "table" && (
          <CertTable list={list} filters={filters} onOpen={openCard} />
        )}
      </main>

      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        detailTo={openDetailTo}
        onClose={closeCard}
      />
    </>
  );
}
