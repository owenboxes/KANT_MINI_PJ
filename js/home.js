// home 화면: 둘러보기 목록만 그립니다. 나머지는 2차 후보라 자리만 있습니다.
renderHeader("home");

document.getElementById("browse-list").innerHTML = CERTS.map((c) =>
  `<li><a href="detail.html?id=${encodeURIComponent(c.id)}"><span>${esc(c.name)}</span><small>${esc(c.category.join(" · "))}</small><span aria-hidden="true">›</span></a></li>`
).join("");
