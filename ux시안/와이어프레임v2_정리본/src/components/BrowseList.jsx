import { Link } from "react-router-dom";
import { CERTS } from "../data/certs.js";

// 둘러보기 목록 (와이어프레임 v2 p.4: 6종을 한 줄씩, 누르면 상세 팝업 / 새 탭은 상세 화면)
export default function BrowseList({ onOpen }) {
  function handleClick(e, id) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(id, e.currentTarget);
  }

  return (
    <ul className="browse-list">
      {CERTS.map((c) => (
        <li key={c.id}>
          <Link to={`/detail?id=${encodeURIComponent(c.id)}`} onClick={(e) => handleClick(e, c.id)}>
            <span className="browse-thumb" aria-hidden="true" />
            <span className="browse-name">{c.name}</span>
            <small>{c.category.join(" · ")}</small>
            <span className="browse-arrow" aria-hidden="true">›</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
