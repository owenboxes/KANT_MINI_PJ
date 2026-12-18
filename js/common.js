// 모든 화면에서 쓰는 공통 코드: 헤더, 로그인 준비 중 안내, 카드, 상세 내용 그리기

// 글자를 안전하게 화면에 넣기 위한 처리 (<, > 같은 문자가 코드로 읽히지 않게 함)
function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 값이 비었거나 "확인 중"이면 "확인 중"으로 보여 줍니다.
function show(value) {
  if (value === null || value === undefined || value === "" || value === "확인 중") return "확인 중";
  return esc(value);
}

// 공통 헤더: 로고, 알약 메뉴(홈 / 추천 자격증), 로그인 버튼(준비 중)
// current: "home" | "certs" | "" (index·상세는 빈 값)
function renderHeader(current) {
  const header = document.getElementById("site-header");
  if (!header) return;
  header.innerHTML = `
    <a class="logo" href="index.html" aria-label="DWAI 처음으로">DWAI</a>
    <nav class="pill-nav" aria-label="주요 메뉴">
      <a href="home.html" ${current === "home" ? 'class="on" aria-current="page"' : ""}>홈</a>
      <a href="certs.html" ${current === "certs" ? 'class="on" aria-current="page"' : ""}>추천 자격증</a>
    </nav>
    <button type="button" class="login-btn" id="login-btn">로그인 · 준비 중</button>
    <p class="toast" id="toast" role="status" hidden>로그인 기능은 준비 중이에요.</p>`;
  document.getElementById("login-btn").addEventListener("click", () => {
    const toast = document.getElementById("toast");
    toast.hidden = false;
    clearTimeout(renderHeader.timer);
    renderHeader.timer = setTimeout(() => (toast.hidden = true), 2500);
  });
}

// 자격증 카드 한 장. 누르면 상세(팝업 또는 상세 페이지)로 갑니다.
function renderCard(item, filters) {
  const c = item.cert;
  const review = c.review && c.review[0] ? c.review[0].text : "";
  return `
    <a class="card" href="detail.html${buildQuery(filters, { id: c.id })}" data-id="${esc(c.id)}">
      <span class="tag">${esc(c.category.join(" · "))}</span>
      <span class="status ${item.status === "응시 가능" ? "ok" : "check"}">${esc(item.status)}</span>
      <strong class="card-name">${esc(c.name)}</strong>
      <span class="card-level">난이도 ${c.difficulty ? esc(c.difficulty) : "산정 중"}</span>
      <span class="card-review">${show(review)}</span>
    </a>`;
}

function listItems(arr) {
  const items = Array.isArray(arr) ? arr : [arr];
  return items.map((v) => `<li>${show(v)}</li>`).join("");
}

// 상세 내용. 팝업과 상세 페이지가 같은 모양을 씁니다. (PRD의 상세 항목 순서)
function renderDetailBody(cert, status) {
  const pass = cert.passRate || {};
  const passText = pass.written === null && pass.practical === null
    ? "확인 중"
    : `필기 ${show(pass.written)} · 실기 ${show(pass.practical)} (${show(pass.year)}년 기준)`;
  const eligibilityNote = cert.eligibility === "확인 중"
    ? '<p class="note">시작 전에 시험 주관처에서 응시 자격을 확인하세요.</p>' : "";
  const link = (url) => (url && url !== "확인 중"
    ? `<a href="${esc(url)}" target="_blank" rel="noopener">바로가기</a>` : "확인 중");
  const support = cert.support || {};
  return `
    <div class="detail-image" aria-hidden="true">${cert.imageUrl ? `<img src="${esc(cert.imageUrl)}" alt="">` : "이미지 자리"}</div>
    <header class="detail-head">
      <span class="tag">${esc(cert.category.join(" · "))}</span>
      <span class="status ${status === "응시 가능" ? "ok" : "check"}">${esc(status)}</span>
      <h1 id="detail-title">${esc(cert.name)}</h1>
      <p class="meta">발급기관 ${show(cert.issuer)} · 난이도 ${cert.difficulty ? esc(cert.difficulty) : "산정 중"}</p>
      <p class="desc">${show(cert.description)}</p>
    </header>
    <section class="block"><h2>응시 자격</h2><p>${show(cert.eligibility)}</p>${eligibilityNote}</section>
    <section class="block"><h2>시험 방식</h2><p>${show(cert.examFormat)}</p></section>
    <section class="block"><h2>합격률</h2><p>${passText}</p></section>
    <section class="block"><h2>공부 순서</h2><ol>${listItems(cert.studyOrder)}</ol></section>
    <section class="block"><h2>취득 절차</h2><ol>${listItems(cert.steps)}</ol></section>
    <section class="block"><h2>시험 일정</h2><p>${show(cert.schedule)}</p></section>
    <section class="block"><h2>접수 · 응시료</h2><p>접수처 ${link(cert.links && cert.links.apply)} · 응시료 ${show(cert.fee)}</p></section>
    <section class="block"><h2>연습 링크</h2><p>${link(cert.links && cert.links.practice)}</p></section>
    <section class="block"><h2>추천 직무</h2><ul>${listItems(cert.recommendedJobs)}</ul></section>
    <section class="block"><h2>다음 단계</h2><ul>${listItems(cert.nextStep)}</ul></section>
    <section class="block"><h2>지원 제도</h2>
      <p>청년 응시료 50% 지원: ${show(support.youthExamFee50)} · 국민내일배움카드 강의: ${show(support.naeilCard)}</p>
      <p class="note">※ 지원 제도 등의 적용 가능 여부는 본인 상황에 따라 다를 수 있어 별도로 확인해야 합니다.</p></section>
    <footer class="source">
      <span>출처 ${cert.source && cert.source.url && cert.source.url !== "확인 중" ? `<a href="${esc(cert.source.url)}" target="_blank" rel="noopener">링크</a>` : "확인 중"}</span>
      <span>확인일 ${show(cert.source && cert.source.checkedAt)}</span>
      <span>확인 상태 ${show(cert.source && cert.source.status)}</span>
    </footer>`;
}

// 없는 id일 때 보여 줄 안내
function renderNotFound(backHref) {
  return `
    <div class="empty">
      <p class="empty-title">찾을 수 없는 자격증이에요</p>
      <p>주소가 잘못되었거나 없는 자격증이에요.</p>
      <a class="btn" href="${esc(backHref)}">추천 목록으로</a>
    </div>`;
}

function findCert(id) {
  return CERTS.find((c) => c.id === id) || null;
}
