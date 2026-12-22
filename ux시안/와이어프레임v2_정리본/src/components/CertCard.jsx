import { Link } from "react-router-dom";
import { buildQuery } from "../lib/filter.js";
import { show } from "../lib/text.js";

// 자격증 카드 한 장 (와이어프레임 v2 p.2 기준: 상단 좌측 분야 칩 / 우측 응시 상태 배지, 이름, 난이도, 한 줄 후기)
export default function CertCard({ item, filters, onOpen }) {
  const c = item.cert;
  const review = c.review && c.review[0] ? c.review[0].text : "";
  const ok = item.status === "응시 가능";

  function handleClick(e) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);
  }

  return (
    <Link className="card" data-cert-id={c.id} to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={handleClick}>
      <div className="card-head">
        <span className="tag">{c.category.join(" · ")}</span>
        <span className={`status ${ok ? "ok" : "check"}`}><span aria-hidden="true">{ok ? "✓ " : "? "}</span>{item.status}</span>
      </div>
      <strong className="card-name">{c.name}</strong>
      <span className="card-level">난이도 {c.difficulty ? c.difficulty : "산정 중"}</span>
      <span className="card-review">{show(review)}</span>
    </Link>
  );
}
