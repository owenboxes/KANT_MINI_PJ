// detail 화면: detail.html?id=값 으로 바로 들어왔을 때 전체 화면으로 보여 줍니다.
// 목록에서 카드를 누르면 같은 내용이 팝업(certs.html)으로 열립니다.

const params = new URLSearchParams(location.search);
const filters = readFilters(location.search);
const backHref = "certs.html" + buildQuery(filters);   // 고른 조건을 유지한 채 돌아갑니다.

document.getElementById("back-link").href = backHref;
renderHeader("");

const cert = findCert(params.get("id"));
const root = document.getElementById("detail-root");

if (cert) {
  document.title = `${cert.name} · DWAI`;
  root.innerHTML = renderDetailBody(cert, eligibilityStatus(cert, filters));
} else {
  // 없는 id: 안내와 목록으로 가는 버튼
  root.innerHTML = renderNotFound(backHref);
}
