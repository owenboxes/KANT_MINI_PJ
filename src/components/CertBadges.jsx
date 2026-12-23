// 분야 태그 + 응시 상태: CertCard와 DetailBody가 같이 씁니다.
export default function CertBadges({ category, status, mine = false }) {
  const ok = status === "응시 가능";
  return (
    <>
      <span className="tag-group">
        <span className="tag">{category.join(" · ")}</span>
        {mine && <span className="tag tag-mine">직접 추가</span>}
      </span>
      <span className={`status ${ok ? "ok" : "check"}`}>
        <span aria-hidden="true">{ok ? "✓ " : "? "}</span>{status}
      </span>
    </>
  );
}
