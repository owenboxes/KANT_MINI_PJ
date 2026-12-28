import { NEED_CHECK } from "../../lib/filter.js";

// 분야 태그 + 응시 상태: CertCard와 DetailBody가 같이 씁니다.
// 우리 필터(신분·학력)만으로 응시 가능한지 알 수 없으면 "상세 자격 확인 필요!"로 보여 주고, 조건은 상세보기 응시 자격에 적어요.
export default function CertBadges({ category, status, mine = false }) {
  const ok = status === "응시 가능";
  return (
    <>
      <span className="tag-group">
        <span className="tag">{category.join(" · ")}</span>
        {mine && <span className="tag tag-mine">직접 추가</span>}
      </span>
      <span className={`status ${ok ? "ok" : "check"}`}>
        {ok ? <><span aria-hidden="true">✓ </span>{status}</> : `${NEED_CHECK}!`}
      </span>
    </>
  );
}
