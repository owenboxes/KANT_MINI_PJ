import { Link } from "react-router-dom";
import { buildQuery } from "../lib/filter.js";
import { show } from "../lib/text.js";
import CertBadges from "./CertBadges.jsx";
import RemoveButton from "./RemoveButton.jsx";
import { certImage } from "../lib/certImages.js";

// onRemove를 주면 오른쪽 위에 "빼기" 버튼이 생기고, item.mine이면 "직접 추가" 표시가 붙어요.
// 자격증 카드 한 장 (와이어프레임 v2 p.2 기준: 상단 좌측 분야 칩 / 우측 응시 상태 배지, 이름, 난이도, 한 줄 후기)
export default function CertCard({ item, filters, onOpen, onRemove }) {
  const c = item.cert;
  const review = c.review && c.review[0] ? c.review[0].text : "";

  function handleClick(e) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);
  }

  const card = (
    <Link className="card" data-cert-id={c.id} to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={handleClick}>
      {certImage(c) && <img className="card-icon" src={certImage(c)} alt="" aria-hidden="true" />}
      <div className="card-head">
        <CertBadges category={c.category} status={item.status} mine={item.mine} />
      </div>
      <strong className="card-name">{c.name}</strong>
      <span className="card-level">난이도 {c.difficulty ? c.difficulty : "산정 중"}</span>
      <span className="card-review">{show(review)}</span>
    </Link>
  );
  if (!onRemove) return card;
  // 링크 안에 버튼을 넣을 수 없어서 카드와 빼기 버튼을 나란히 감쌉니다.
  return <div className="card-wrap">{card}<RemoveButton name={c.name} onRemove={() => onRemove(c.id)} /></div>;
}
