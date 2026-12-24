import { Link } from "react-router-dom";
import { show, certReview } from "../../lib/text.js";
import CertBadges from "../common/CertBadges.jsx";
import RemoveButton from "./RemoveButton.jsx";
import { certImage } from "../../lib/certImages.js";

// onRemove를 주면 오른쪽 위에 "빼기" 버튼이 생기고, item.mine이면 "직접 추가" 표시가 붙어요.
// 자격증 카드 한 장 (와이어프레임 v2 p.2 기준: 상단 좌측 분야 칩 / 우측 응시 상태 배지, 이름, 난이도, 후기 작성자와 두 줄 후기)
// 휴대폰에서는 CSS(certs.css)로 한 줄 목록처럼 줄이고 후기를 숨겨요. 후기 전체는 상세에서 볼 수 있어요.
export default function CertCard({ item, onOpen, onRemove }) {
  const c = item.cert;
  const { reviewer, text: review, isSample } = certReview(c);

  function handleClick(e) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(c.id, e.currentTarget);
  }

  const card = (
    <Link className="card" data-cert-id={c.id} to={`/detail?id=${c.id}`} onClick={handleClick}>
      {certImage(c) && <img className="card-icon" src={certImage(c)} width="256" height="256" alt="" aria-hidden="true" />}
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
