import { Link } from "react-router-dom";
import { buildQuery } from "../lib/filter.js";
import { show } from "../lib/text.js";

// 자격증 카드 한 장. 누르면 상세를 엽니다. (목록에서는 팝업, 주소로 바로 오면 상세 화면)
export default function CertCard({ item, filters, onOpen }) {
  const c = item.cert;
  const review = c.review && c.review[0] ? c.review[0].text : "";
  const ok = item.status === "응시 가능";

  function handleClick(e) {
    // 새 탭·보조키 클릭은 원래 링크대로 이동하고, 일반 클릭만 팝업으로 엽니다.
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);   // 누른 카드도 함께 넘겨 팝업이 닫히면 이 카드로 포커스를 돌려줍니다.
  }

  return (
    <Link className="card" data-cert-id={c.id} to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={handleClick}>
      <span className="tag">{c.category.join(" · ")}</span>
      <span className={`status ${ok ? "ok" : "check"}`}><span aria-hidden="true">{ok ? "✓ " : "? "}</span>{item.status}</span>
      <strong className="card-name">{c.name}</strong>
      <span className="card-level">난이도 {c.difficulty ? c.difficulty : "산정 중"}</span>
      <span className="card-review">{show(review)}</span>
    </Link>
  );
}
