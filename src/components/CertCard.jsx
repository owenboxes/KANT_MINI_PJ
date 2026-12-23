import { Link } from "react-router-dom";
import { show } from "../lib/text.js";
import CertBadges from "./CertBadges.jsx";
import RemoveButton from "./RemoveButton.jsx";
import { certImage } from "../lib/certImages.js";

// onRemove를 주면 오른쪽 위에 "빼기" 버튼이 생기고, item.mine이면 "직접 추가" 표시가 붙어요.
// 자격증 카드 한 장 (와이어프레임 v2 p.2 기준: 상단 좌측 분야 칩 / 우측 응시 상태 배지, 이름, 난이도, 후기 작성자와 두 줄 후기)
export default function CertCard({ item, onOpen, onRemove }) {
  const c = item.cert;
  const { reviewer, text = "" } = (c.review && c.review[0]) || {};
  // 지어낸 후기는 글 앞에 "(예시 후기)"가 붙어 있어요 → 글에서는 떼고, 작성자 앞에 "예시 후기" 표시로 보여 줌 (PRD 기준)
  const isSample = text.startsWith("(예시 후기)");
  const review = isSample ? text.replace("(예시 후기)", "").trim() : text;

  function handleClick(e) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);
  }

  const card = (
    <Link className="card" data-cert-id={c.id} to={`/detail?id=${c.id}`} onClick={handleClick}>
      {certImage(c) && <img className="card-icon" src={certImage(c)} alt="" aria-hidden="true" />}
      <div className="card-head">
        <CertBadges category={c.category} status={item.status} mine={item.mine} />
      </div>
      <strong className="card-name">{c.name}</strong>
      <span className="card-level">난이도 {c.difficulty ? c.difficulty : "산정 중"}</span>
      <div className="card-review">
        {(isSample || reviewer) && (
          <span className="card-reviewer">
            {isSample && <span className="card-sample">예시 후기</span>}
            {reviewer}
          </span>
        )}
        <span className="card-review-text">{show(review)}</span>
      </div>
    </Link>
  );
  if (!onRemove) return card;
  // 링크 안에 버튼을 넣을 수 없어서 카드와 빼기 버튼을 나란히 감쌉니다.
  return <div className="card-wrap">{card}<RemoveButton name={c.name} onRemove={() => onRemove(c.id)} /></div>;
}
