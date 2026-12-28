import { useEffect, useState } from "react";
import { prefersCalm } from "../../lib/motion.js";

const PER_PAGE = 4; // 한 페이지에 보이는 줄 수 (certs.css의 --rows 최댓값과 같게)

// 휴대폰에서 추천 목록을 옆으로 넘길 때, 아래에 지금 페이지와 남은 페이지 수를 보여 줍니다. (넓은 화면에서는 CSS로 숨김)
// gridRef: 옆으로 넘기는 목록, total: 목록에 든 칸 수, resetKey: 바뀌면 첫 페이지로 돌아감
export default function CardPager({ gridRef, total, resetKey }) {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(total / PER_PAGE);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const update = () => setPage(Math.round(grid.scrollLeft / grid.clientWidth));
    update();
    grid.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      grid.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [gridRef, total]);

  useEffect(() => {
    gridRef.current?.scrollTo({ left: 0 });
  }, [gridRef, resetKey]);

  if (pages <= 1) return null;
  const now = Math.min(page, pages - 1);
  const rest = pages - 1 - now;

  function go(to) {
    const grid = gridRef.current;
    const calm = prefersCalm();
    grid.scrollTo({ left: to * grid.clientWidth, behavior: calm ? "auto" : "smooth" });
  }

  return (
    <nav className="card-pager" aria-label="추천 자격증 페이지">
      <button type="button" aria-label="이전 페이지" aria-disabled={now === 0} onClick={() => now > 0 && go(now - 1)}>‹</button>
      <div className="card-pager-info">
        <span className="card-pager-dots" aria-hidden="true">
          {Array.from({ length: pages }, (_, i) => <i key={i} className={i === now ? "on" : ""} />)}
        </span>
        <p aria-live="polite">
          <strong>{now + 1} / {pages}</strong> {rest > 0 ? `${rest}페이지 더 있어요` : "마지막 페이지예요"}
        </p>
      </div>
      <button type="button" aria-label="다음 페이지" aria-disabled={rest === 0} onClick={() => rest > 0 && go(now + 1)}>›</button>
    </nav>
  );
}
