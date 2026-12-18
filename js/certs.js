// certs 화면: 주소의 조건을 읽어 목록을 걸러 보여 줍니다.
//  - 조건이 1개도 없으면 카드 대신 "필터 없음" 안내
//  - 조건이 있는데 결과가 없으면 "결과 없음" 안내
//  - 조건을 바꾸면 새로고침 없이 목록·결과 수가 바뀌고 주소도 함께 바뀝니다. (상세에 갔다 와도 유지)

let filters = readFilters(location.search);

const el = {
  toggle: document.getElementById("filter-toggle"),
  count: document.getElementById("filter-count"),
  bar: document.getElementById("filter-bar"),
  identity: document.getElementById("f-identity"),
  field: document.getElementById("f-field"),
  edu: document.getElementById("f-edu"),
  apply: document.getElementById("filter-apply"),
  resultCount: document.getElementById("result-count"),
  grid: document.getElementById("card-grid"),
  none: document.getElementById("filter-none"),
  noResult: document.getElementById("no-result"),
  dialog: document.getElementById("detail-dialog"),
  dialogBody: document.getElementById("dialog-body")
};

// 조건 바의 선택지 만들기
function buildFilterBar() {
  el.identity.innerHTML = ['<option value="">선택 안 함</option>']
    .concat(IDENTITIES.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`)).join("");
  el.edu.innerHTML = ['<option value="">선택 안 함</option>']
    .concat(EDUCATIONS.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`)).join("");
  el.field.innerHTML = FIELDS.map((v) =>
    `<label class="check"><input type="checkbox" name="field" value="${esc(v)}"> ${esc(v)}</label>`).join("");
}

// 지금 조건을 조건 바에 표시
function syncFilterBar() {
  el.identity.value = filters.identity;
  el.edu.value = filters.edu;
  el.field.querySelectorAll("input").forEach((box) => (box.checked = filters.field.includes(box.value)));
}

// 조건 바에서 읽어 filters 갱신
function readFilterBar() {
  filters = {
    identity: el.identity.value,
    field: [...el.field.querySelectorAll("input:checked")].map((b) => b.value),
    edu: el.edu.value
  };
}

function setBarOpen(open) {
  el.bar.hidden = !open;
  el.toggle.setAttribute("aria-expanded", String(open));
}

function render() {
  const n = countFilters(filters);
  el.count.textContent = String(n);
  el.grid.innerHTML = "";
  el.none.hidden = true;
  el.noResult.hidden = true;

  if (n === 0) {
    // 필터 없음: 6개를 보여 주지 않고 안내만
    el.resultCount.textContent = "";
    el.none.hidden = false;
    setBarOpen(true);
    return;
  }

  const list = filterCerts(CERTS, filters);
  el.resultCount.textContent = `결과 ${list.length}개`;
  if (list.length === 0) {
    el.noResult.hidden = false;
    return;
  }
  el.grid.innerHTML = list.map((item) => renderCard(item, filters)).join("");
}

// 조건이 바뀔 때: 주소를 바꾸고(새로고침 없음) 목록을 다시 그립니다.
function onFilterChange() {
  readFilterBar();
  history.replaceState(null, "", "certs.html" + buildQuery(filters));
  render();
}

el.bar.addEventListener("change", onFilterChange);
el.bar.addEventListener("submit", (e) => e.preventDefault());
el.apply.addEventListener("click", () => { if (countFilters(filters) > 0) setBarOpen(false); });
el.toggle.addEventListener("click", () => setBarOpen(el.bar.hidden));
document.getElementById("pick-filter").addEventListener("click", () => { setBarOpen(true); el.identity.focus(); });
document.getElementById("change-filter").addEventListener("click", () => { setBarOpen(true); el.identity.focus(); });

// 카드를 누르면 상세를 팝업으로 엽니다. (새 탭·보조키 클릭은 원래 링크대로 이동)
el.grid.addEventListener("click", (e) => {
  const link = e.target.closest("a.card");
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  const cert = findCert(link.dataset.id);
  if (!cert) return;
  el.dialogBody.innerHTML = renderDetailBody(cert, eligibilityStatus(cert, filters));
  el.dialog.showModal();
  el.dialog.scrollTop = 0;
});

document.getElementById("dialog-close").addEventListener("click", () => el.dialog.close());
// 팝업 바깥(어두운 영역)을 누르면 닫습니다.
el.dialog.addEventListener("click", (e) => { if (e.target === el.dialog) el.dialog.close(); });

renderHeader("certs");
buildFilterBar();
syncFilterBar();
setBarOpen(countFilters(filters) === 0);
render();
