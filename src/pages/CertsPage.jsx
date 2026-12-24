import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/common/Header.jsx";
import CertCard from "../components/certs/CertCard.jsx";
import AddCertCard from "../components/certs/AddCertCard.jsx";
import AddCertDialog from "../components/certs/AddCertDialog.jsx";
import CertTools from "../components/certs/CertTools.jsx";
import ExcludedList from "../components/certs/ExcludedList.jsx";
import { OwnedAll, OwnedNote, SearchNone } from "../components/certs/ListNotices.jsx";
import CardPager from "../components/certs/CardPager.jsx";
import UndoBar from "../components/certs/UndoBar.jsx";
import { DropGooFilter } from "../components/certs/RemoveButton.jsx";
import DetailDialog from "../components/common/DetailDialog.jsx";
import ConditionChips from "../components/common/ConditionChips.jsx";
import ConditionPanel from "../components/certs/ConditionPanel.jsx";
import CheckList from "../components/certs/CheckList.jsx";
import CertTrends from "../components/certs/CertTrends.jsx";
import { FilterNone, NoResult } from "../components/common/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { FIELDS, readFilters, buildQuery, countFilters, eligibilityStatus, hiddenIds, unlockedBy } from "../lib/filter.js";
import { currentFilters, saveLastFilters } from "../lib/lastFilters.js";
import { glideCards, shrinkAway } from "../lib/cardMotion.js";
import useUser from "../lib/useUser.js";
import usePopupHistory from "../lib/usePopupHistory.js";
import { SORTS, searchItems, sortItems } from "../lib/certTools.js";
import { pickedIds, removedOwnedCount, shortName, toggleCert, recommend } from "../lib/myCerts.js";
import useMyCerts from "../lib/useMyCerts.js";
import "../styles/certs.css";
import "../styles/detail.css";
import "../styles/certAdd.css";

// v2 · certs (와이어프레임 p.2 기준):
// - 상단 제목 줄: 좌측 "추천 자격증", 우측 필터(정렬) 버튼과 이름 검색창 (CertTools, 2차 와이어프레임)
// - 알약형 조건 칩 바: 좌측 "내 조건" + 선택 칩, 우측 "조건 다시 고르기" (누르면 상자 안에서 펼치고 접음, 이동 없음)
// - 카드 3열 그리드, 클릭 시 상세 팝업 (닫히면 누른 카드로 포커스 복귀)
// - 휴대폰: 한 줄 목록형 카드를 4개씩 옆으로 넘겨 봄, 아래에 남은 페이지 수 (CardPager)
// - 카드를 빼면 줄어들며 사라지고, 잠깐 "되돌리기"가 나옴 (UndoBar)
// - 추천 목록에는 "응시 가능"만. 자격을 더 확인해야 하는 자격증은 아래 CheckList에서 직접 추가
// - 6종을 다 담지 않았으면 "+ 자격증 직접 추가" 카드 → 전체 자격증 팝업에서 추가·빼기·상세보기
// - 조건 0개면 6개 카드 대신 FilterNone 안내
export default function CertsPage() {
  const { search, state } = useLocation();
  const navigate = useNavigate();
  const filters = currentFilters(search);
  const n = countFilters(filters);
  const { status, ownedCerts } = useUser(); // 취득한 자격증 id (로그인하지 않았으면 빈 목록)

  // 팝업을 열 때 방문 기록을 하나 쌓아서, 뒤로가기를 누르면 홈이 아니라 추천 자격증 화면으로 돌아와요.
  const { popup, openPopup, closePopup } = usePopupHistory();
  const openId = popup?.name === "detail" ? popup.id : null;
  const triggerRef = useRef(null);
  const byKeyboardRef = useRef(false);
  // 홈에서 "조건 다시 고르기"로 들어오면(state.openFilter) 조건 칸을 펼친 채로 시작해요.
  const [panelOpen, setPanelOpen] = useState(Boolean(state?.openFilter));
  const panelRef = useRef(null);
  const resetRef = useRef(null);
  const { my, readMy, changeMy } = useMyCerts(); // 로그인하면 직접 추가한 자격증이 계정에 저장됨
  const gridRef = useRef(null);
  const [undo, setUndo] = useState(null); // 방금 뺀 카드 { id, name, before }
  const addOpen = popup?.name === "add";
  const addRef = useRef(null);

  // 조건 설정을 마치고 들어올 때의 등장 효과(is-intro)는 한 번만. 계속 켜 두면 순서가 바뀐 카드만 다시 날아옴
  const [intro, setIntro] = useState(Boolean(state?.fromSetup));
  useEffect(() => {
    if (!intro) return undefined;
    const timer = setTimeout(() => setIntro(false), 1300);
    return () => clearTimeout(timer);
  }, [intro]);

  // 홈 아래쪽에서 눌러 들어와도 펼친 칸이 보이게, 처음 한 번만 맨 위로 올립니다.
  useLayoutEffect(() => {
    if (state?.openFilter || state?.fromHome) window.scrollTo(0, 0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function showAll() {
    changeFilters({ identity: "", field: [...FIELDS], edu: "" });
  }
  function openCard(id, el) {
    triggerRef.current = el || null;
    byKeyboardRef.current = Boolean(el && el.matches(":focus-visible")); // Tab 키로 골라서 열었는지
    openPopup({ name: "detail", id });
  }
  function closeCard() {
    closePopup();
    const el = triggerRef.current;
    if (!el || !el.isConnected) return;
    el.focus({ preventScroll: true });
    if (!byKeyboardRef.current) el.blur(); // 마우스로 열었으면 선택 표시(빼기 버튼·테두리)를 남기지 않음
  }

  // 안내 화면의 "조건 고르기"·"조건 바꾸기": 조건 칸을 펼치고 첫 선택 버튼으로 포커스와 화면을 옮깁니다.
  function showPanel() {
    flushSync(() => setPanelOpen(true));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current.querySelector("button").focus({ preventScroll: true });
    panelRef.current.parentElement.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }
  // 고를 때마다 조건을 저장하고 목록을 바로 갱신합니다. (주소에는 조건을 붙이지 않고, 뒤로가기 기록도 늘리지 않음)
  function changeFilters(next) {
    saveLastFilters(next); // 모두 풀면 홈도 "추천 없음"이 되도록
    setUndo(null);
    setIntro(false);
    navigate("/certs", { replace: true });
  }

  const chips = [];
  if (filters.identity) chips.push(filters.identity);
  filters.field.forEach((f) => chips.push(f));
  if (filters.edu) chips.push(filters.edu);

  // list: 바로 응시할 수 있는 추천, check: 자격을 더 확인해야 해서 추천 목록에 바로 넣지 않는 자격증
  const { ready: list, check, excluded } = recommend(filters, ownedCerts);
  const hasResult = list.length + check.length + excluded.length > 0;

  // 화면에 보일 카드 = 추천 결과 - 뺀 것 + 직접 추가한 것
  const query = buildQuery(filters);
  const recommended = list.map((item) => item.cert.id);
  const shownIds = pickedIds(recommended, my, query, ownedCerts);
  const shown = shownIds.map((id) => list.find((item) => item.cert.id === id)
    || { cert: findCert(id), status: eligibilityStatus(findCert(id), filters, ownedCerts), mine: true })
    .map((item) => {
      const by = unlockedBy(item.cert, filters, ownedCerts); // 취득해서 새로 열린 카드에는 이유를 적음
      return by ? { ...item, by: shortName(findCert(by)) } : item;
    });
  const left = CERTS.length - hiddenIds(ownedCerts).length - shown.length; // 숨긴 자격증은 담을 수 없으니 빼고 셈
  const toCheck = check.map((item) => item.cert).filter((c) => !shownIds.includes(c.id));
  const outList = excluded.filter((item) => !shownIds.includes(item.cert.id));

  // 이름 검색과 정렬은 보이는 순서만 바꾸고, 고른 조건과 담은 목록은 그대로 둠
  const [word, setWord] = useState("");
  const [sort, setSort] = useState("rec");
  const searching = word.trim() !== "";
  const cards = sortItems(searchItems(shown, word), sort);
  const order = SORTS.find((s) => s.id === sort);

  // 순서나 조건을 바꾸면 처음 들어올 때처럼 모든 카드가 앞에서부터 한 장씩 차례로 올라옴 (7번째부터는 오래 걸리지 않게 함께)
  const listKey = `${query}|${sort}`;
  const listKeyRef = useRef(listKey);
  useLayoutEffect(() => {
    if (listKeyRef.current === listKey) return; // 처음 들어왔을 때는 제외
    listKeyRef.current = listKey;
    if (!gridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...gridRef.current.children].forEach((el, i) => el.animate(
      [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
      { duration: 450, delay: Math.min(i, 6) * 70, easing: "ease-out", fill: "backwards" }
    ));
  }); // 조건은 저장소에서 읽는 값이라 [listKey]로 두면 React가 건너뛸 때가 있어, 그릴 때마다 위에서 직접 비교

  // 로그인을 확인하는 동안에는 취득한 카드가 보였다가 사라지지 않게 잠깐 기다림. 오래 걸리면(3초) 먼저 보여 줌
  const [waited, setWaited] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setWaited(true), 3000);
    return () => clearTimeout(timer);
  }, []);
  const waiting = n > 0 && status === "loading" && !waited;

  const ownedCount = n > 0 ? removedOwnedCount(filters, my, ownedCerts) : 0;
  const ownedAll = ownedCount > 0 && list.length === 0 && shown.length === 0; // 취득해서 추천 목록이 비었음
  const showCards = !waiting && hasResult && !ownedAll;
  const canAdd = left > 0 && !searching;
  const countText = `${searching ? "검색 결과" : "결과"} ${cards.length}개`;

  function toggleMine(id) {
    setUndo(null);
    changeMy(toggleCert(id, recommended, readMy(), query)); // 연달아 빠르게 눌러도 항상 최신 목록에서 계산
  }
  const cardBox = (id) => gridRef.current?.querySelector(`[data-cert-id="${id}"]`)?.closest(".card-wrap");

  // 카드를 빼면 누른 버튼이 사라지므로 + 카드로 포커스를 보냅니다.
  async function removeCard(id) {
    const box = cardBox(id);
    if (!box || box.inert) return; // 사라지는 중에 또 누른 경우
    box.inert = true;
    await shrinkAway(box);
    const before = readMy();
    glideCards(gridRef.current, () => {
      changeMy(toggleCert(id, recommended, before, query));
      setUndo({ id, name: findCert(id).name.replace(/\s*\(.*\)$/, ""), before });
    });
    addRef.current?.focus({ preventScroll: true });
  }
  function undoRemove() {
    glideCards(gridRef.current, () => {
      changeMy(undo.before);
      setUndo(null);
    });
    cardBox(undo.id)?.querySelector(".card").focus({ preventScroll: true });
  }
  function closeAdd() {
    closePopup();
    (addRef.current || resetRef.current)?.focus({ preventScroll: true });
  }

  const openCert = openId ? findCert(openId) : null;

  // 예전 링크처럼 주소로 받은 조건은 이 탭에 기억해 두고, 주소는 /certs로 짧게 정리합니다. (홈도 이 조건을 같이 씀)
  useEffect(() => {
    if (!search) return;
    if (countFilters(readFilters(search)) > 0) saveLastFilters(filters);
    navigate("/certs", { replace: true, state });
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Header />
      <DropGooFilter />
      <main className={`certs-main${state?.fromSetup ? " is-arriving" : ""}`}>
        <div className="certs-top">
          <h1>추천 자격증</h1>
          {showCards && <p className="result-count is-narrow" aria-live="polite">{countText}</p>}
          {showCards && <CertTools word={word} onWord={(text) => { setIntro(false); setWord(text); }} sort={sort} onSort={(id) => { setIntro(false); setSort(id); }} />}
        </div>

        <section className={`condition-bar${panelOpen ? " is-open" : ""}`} aria-label="선택한 조건">
          <div className="condition-chips">
            <span className="condition-label">내 조건</span>
            {chips.length === 0
              ? <span className="condition-empty">선택된 조건 없음</span>
              : <ConditionChips filters={filters} />}
          </div>
          <button
            ref={resetRef}
            type="button"
            className="condition-reset"
            aria-expanded={panelOpen}
            aria-controls="condition-panel"
            onClick={() => setPanelOpen(!panelOpen)}
          >
            {panelOpen ? <>접기&nbsp;<span aria-hidden="true">▴</span></> : "조건 다시 고르기"}
          </button>
          <ConditionPanel id="condition-panel" open={panelOpen} filters={filters} onChange={changeFilters} panelRef={panelRef} />
        </section>

        {n === 0 && <FilterNone onPickFilters={showPanel} />}
        {waiting && <p className="certs-wait" role="status">추천 목록을 준비하고 있어요</p>}
        {!waiting && ownedAll && <OwnedAll hasCheck={toCheck.length > 0} onPickFilters={showPanel} onBrowse={() => openPopup({ name: "add" })} />}
        {!waiting && n > 0 && !hasResult && !ownedAll && <NoResult onPickFilters={showPanel} onShowAll={showAll} onOpen={openCard} />}
        {showCards && (
          <div className="list-guide">
            <p><span className="is-wide">{order.guide}</span><span className="is-narrow">{order.short}</span></p>
            <p className="result-count is-wide" aria-live="polite">{countText}</p>
          </div>
        )}
        {showCards && ownedCount > 0 && <OwnedNote count={ownedCount} />}
        {showCards && searching && cards.length === 0 && (
          <SearchNone word={word} total={CERTS.length - hiddenIds(ownedCerts).length} onClear={() => setWord("")} onBrowse={() => openPopup({ name: "add" })} />
        )}
        {showCards && (cards.length > 0 || canAdd) && (
          <div
            ref={gridRef}
            className={`card-grid${intro ? " is-intro" : ""}`}
            style={{ "--rows": Math.min(4, cards.length + (canAdd ? 1 : 0)) }}
          >
            {cards.map((item) => <CertCard key={item.cert.id} item={item} onOpen={openCard} onRemove={removeCard} />)}
            {canAdd && <AddCertCard left={left} buttonRef={addRef} onOpen={() => openPopup({ name: "add" })} />}
          </div>
        )}
        {showCards && <CardPager gridRef={gridRef} total={cards.length + (canAdd ? 1 : 0)} resetKey={`${query}|${sort}|${word.trim()}`} />}
        {!waiting && toCheck.length > 0 && <CheckList certs={toCheck} onOpen={openCard} onAdd={toggleMine} />}
        {!waiting && outList.length > 0 && <ExcludedList items={outList} onOpen={openCard} onAdd={toggleMine} />}
        {hasResult && <CertTrends />}
      </main>

      <UndoBar item={undo} onUndo={undoRemove} onClose={() => setUndo(null)} />
      <AddCertDialog open={addOpen} pickedIds={shownIds} filters={filters} owned={ownedCerts} onToggle={toggleMine} onClose={closeAdd} />
      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters, ownedCerts) : ""}
        onClose={closeCard}
      />
    </>
  );
}
