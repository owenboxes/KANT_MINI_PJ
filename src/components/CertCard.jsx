import { Link } from "react-router-dom";
import { buildQuery } from "../lib/filter.js";
import { show } from "../lib/text.js";
import CertBadges from "./CertBadges.jsx";
import { certImage } from "../lib/certImages.js";
import { TrendLine } from "./CertTrends.jsx";

// 자격증 카드 한 장 (와이어프레임 v2 p.2 기준: 상단 좌측 분야 칩 / 우측 응시 상태 배지, 이름, 난이도, 한 줄 후기)
export default function CertCard({ item, filters, onOpen }) {
  const c = item.cert;
  const review = c.review && c.review[0] ? c.review[0].text : "";

  function handleClick(e) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);
  }

  return (
    <Link className="card" data-cert-id={c.id} to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={handleClick}>
      {certImage(c) && <img className="card-icon" src={certImage(c)} alt="" aria-hidden="true" />}
      <div className="card-head">
        <CertBadges category={c.category} status={item.status} />
      </div>
      <strong className="card-name">{c.name}</strong>
      <span className="card-level">난이도 {c.difficulty ? c.difficulty : "산정 중"}</span>
      <span className="card-review">{show(review)}</span>
      <TrendLine id={c.id} />
    </Link>
  );
}
