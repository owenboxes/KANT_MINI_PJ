import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import CertCard from "../components/CertCard.jsx";
import AddCertCard from "../components/AddCertCard.jsx";
import AddCertDialog from "../components/AddCertDialog.jsx";
import { DropGooFilter } from "../components/RemoveButton.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import FilterDialog from "../components/FilterDialog.jsx";
import ConditionChips from "../components/ConditionChips.jsx";
import CheckList from "../components/CheckList.jsx";
import CertTrends from "../components/CertTrends.jsx";
import { FilterNone, NoResult } from "../components/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { FIELDS, readFilters, buildQuery, countFilters, eligibilityStatus, readLastFilters, saveLastFilters } from "../lib/filter.js";
import { readMyCerts, saveMyCerts, pickedIds, toggleCert, recommend } from "../lib/myCerts.js";
import "../styles/certs.css";
import "../styles/detail.css";
import "../styles/certAdd.css";

// v2 · certs (와이어프레임 p.2 기준):
// - 상단 제목 줄: 좌측 "추천 자격증", 우측 "결과 N개"
// - 알약형 조건 칩 바: 좌측 "내 조건" + 선택 칩, 우측 "조건 다시 고르기" (필터 팝업, 이동 없음)
// - 카드 3열 그리드, 클릭 시 상세 팝업 (닫히면 누른 카드로 포커스 복귀)
// - 추천 목록에는 "응시 가능"만. 자격을 더 확인해야 하는 자격증은 아래 CheckList에서 직접 추가
// - 6종을 다 담지 않았으면 "+ 자격증 직접 추가" 카드 → 전체 자격증 팝업에서 추가·빼기·상세보기
// - 조건 0개면 6개 카드 대신 FilterNone 안내
export default function CertsPage() {
  const { search, state } = useLocation();
  const navigate = useNavigate();
  const raw = search ? readFilters(search) : readLastFilters();
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const n = countFilters(filters);

  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);
  const byKeyboardRef = useRef(false);
  // 홈에서 "조건 다시 고르기"로 들어오면(state.openFilter) 조건 팝업을 열린 채로 시작해요.
  const [filterOpen, setFilterOpen] = useState(Boolean(state?.openFilter));
  // 12/23 민규: 홈에서 넘어오면 화면 맨 위에서 시작해요. (조건은 이 탭에 저장된 것을 그대로 써서 주소는 /certs만)
  useEffect(() => {
    if (state?.fromHome) window.scrollTo(0, 0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const filterTriggerRef = useRef(null);
  const resetRef = useRef(null);
  const [my, setMy] = useState(readMyCerts);
  const [addOpen, setAddOpen] = useState(false);
  const addRef = useRef(null);

  // 12/23 민규: 조건이 하나도 없으면 팝업 대신 첫 화면(로고 오프닝)부터 다시 시작해요.
  function restartSetup() {
    navigate("/");
  }
  function showAll() {
    navigate("/certs" + buildQuery({ identity: "", field: [...FIELDS], edu: "" }), { replace: true });
  }
  function openCard(id, el) {
    triggerRef.current = el || null;
    byKeyboardRef.current = Boolean(el && el.matches(":focus-visible")); // Tab 키로 골라서 열었는지
    setOpenId(id);
  }
  function closeCard() {
    setOpenId(null);
    const el = triggerRef.current;
    if (!el || !el.isConnected) return;
    el.focus({ preventScroll: true });
    if (!byKeyboardRef.current) el.blur(); // 마우스로 열었으면 선택 표시(빼기 버튼·테두리)를 남기지 않음
  }

  // 필터 팝업: 고를 때마다 주소의 조건만 바꿔 목록을 바로 갱신합니다. (뒤로가기 기록은 늘리지 않음)
  function openFilters(e) {
    filterTriggerRef.current = e.currentTarget;
    setFilterOpen(true);
  }
  function changeFilters(next) {
    navigate("/certs" + buildQuery(next), { replace: true });
    saveLastFilters(next); // 모두 풀면 홈도 "추천 없음"이 되도록
  }
  function closeFilters() {
    setFilterOpen(false);
    // 누른 버튼이 사라졌으면(안내 화면 → 목록) "조건 다시 고르기"로 포커스를 보냅니다.
    const el = filterTriggerRef.current;
    const target = el && el.isConnected ? el : resetRef.current;
    if (target) target.focus({ preventScroll: true });
  }

  const chips = [];
  if (filters.identity) chips.push(filters.identity);
  filters.field.forEach((f) => chips.push(f));
  if (filters.edu) chips.push(filters.edu);

  // list: 바로 응시할 수 있는 추천, check: 자격을 더 확인해야 해서 추천 목록에 바로 넣지 않는 자격증
  const { ready: list, check } = recommend(filters);
  const hasResult = list.length + check.length > 0;

  // 화면에 보일 카드 = 추천 결과 - 뺀 것 + 직접 추가한 것
  const query = buildQuery(filters);
  const recommended = list.map((item) => item.cert.id);
  const shownIds = pickedIds(recommended, my, query);
  const shown = shownIds.map((id) => list.find((item) => item.cert.id === id)
    || { cert: findCert(id), status: eligibilityStatus(findCert(id), filters), mine: true });
  const left = CERTS.length - shown.length;
  const toCheck = check.map((item) => item.cert).filter((c) => !shownIds.includes(c.id));

  function toggleMine(id) {
    const next = toggleCert(id, recommended, my, query);
    setMy(next);
    saveMyCerts(next);
  }
  // 카드를 빼면 누른 버튼이 사라지므로 + 카드로 포커스를 보냅니다.
  function removeCard(id) {
    toggleMine(id);
    setTimeout(() => addRef.current?.focus({ preventScroll: true }), 0);
  }
  function closeAdd() {
    setAddOpen(false);
    (addRef.current || resetRef.current)?.focus({ preventScroll: true });
  }

  const openCert = openId ? findCert(openId) : null;

  // 주소로 받은 조건을 이 탭에 기억해 두고, 주소는 /certs로 짧게 정리합니다. (홈도 이 조건을 같이 씀)
  useEffect(() => {
    if (!search) return;
    saveLastFilters(filters);
    navigate("/certs", { replace: true, state });
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Header />
      <DropGooFilter />
      <main className="certs-main">
        <div className="certs-top">
          <h1>추천 자격증</h1>
          {n > 0 && <p className="result-count" aria-live="polite">결과 {shown.length}개</p>}
        </div>

        <section className="condition-bar" aria-label="선택한 조건">
          <div className="condition-chips">
            <span className="condition-label">내 조건</span>
            {chips.length === 0
              ? <span className="condition-empty">선택된 조건 없음</span>
              : <ConditionChips filters={filters} />}
          </div>
          <button ref={resetRef} type="button" className="condition-reset" aria-haspopup={n > 0 ? "dialog" : undefined} onClick={n > 0 ? openFilters : restartSetup}>조건 다시 고르기</button>
        </section>

        {n === 0 && <FilterNone onPickFilters={restartSetup} />}
        {n > 0 && !hasResult && <NoResult onPickFilters={openFilters} onShowAll={showAll} onOpen={openCard} filters={filters} />}
        {hasResult && (
          <div className={`card-grid${state?.fromSetup ? " is-intro" : ""}`}>
            {shown.map((item) => <CertCard key={item.cert.id} item={item} filters={filters} onOpen={openCard} onRemove={removeCard} />)}
            {left > 0 && <AddCertCard left={left} buttonRef={addRef} onOpen={() => setAddOpen(true)} />}
          </div>
        )}
        {toCheck.length > 0 && <CheckList certs={toCheck} onOpen={openCard} onAdd={toggleMine} />}
        {hasResult && <CertTrends />}
      </main>

      <FilterDialog open={filterOpen} filters={filters} count={shown.length} onChange={changeFilters} onClose={closeFilters} />
      <AddCertDialog open={addOpen} pickedIds={shownIds} filters={filters} onToggle={toggleMine} onClose={closeAdd} />
      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={closeCard}
      />
    </>
  );
}
