// 분야 태그 + 응시 상태: CertCard와 DetailBody가 같이 씁니다.
export default function CertBadges({ category, status }) {
  const ok = status === "응시 가능";
  return (
    <>
      <span className="tag">{category.join(" · ")}</span>
      <span className={`status ${ok ? "ok" : "check"}`}>
        <span aria-hidden="true">{ok ? "✓ " : "? "}</span>{status}
      </span>
    </>
  );
}
