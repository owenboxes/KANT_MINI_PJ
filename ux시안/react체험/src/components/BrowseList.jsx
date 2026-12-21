import { Link } from "react-router-dom";
import { CERTS } from "../data/certs.js";

// 둘러보기 목록: 6종을 한 줄씩. 누르면 상세 화면으로 갑니다.
export default function BrowseList() {
  return (
    <ul className="browse-list">
      {CERTS.map((c) => (
        <li key={c.id}>
          <Link to={`/detail?id=${encodeURIComponent(c.id)}`}>
            <span>{c.name}</span>
            <small>{c.category.join(" · ")}</small>
            <span aria-hidden="true">›</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
