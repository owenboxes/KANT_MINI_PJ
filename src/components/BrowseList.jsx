import { Link } from "react-router-dom";
import { CERTS } from "../data/certs.js";
import { buildQuery } from "../lib/filter.js";

const NO_FILTERS = { identity: "", field: [], edu: "" };

// 둘러보기 줄 목록: home은 6개 모두, "결과 없음" 화면은 items로 받은 것만 보여 줍니다.
export default function BrowseList({ items = CERTS, filters = NO_FILTERS, onOpen }) {
  function handleClick(e, id) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(id, e.currentTarget);
  }

  return (
    <ul className="browse-list">
      {items.map((c) => (
        <li key={c.id}>
          <Link to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={(e) => handleClick(e, c.id)}>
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
