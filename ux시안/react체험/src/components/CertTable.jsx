import { Link } from "react-router-dom";
import { buildQuery } from "../lib/filter.js";
import { show } from "../lib/text.js";

// 목록 비교표(G12-1): certs.js 값만으로 분야·응시 상태·난이도·시행 기관·시험 일정을 나란히 비교합니다.
export default function CertTable({ list, filters, onOpen }) {
  function handleClick(e, id) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(id, e.currentTarget);
  }

  return (
    <table className="cert-table">
      <caption>추천 자격증 비교표 (자격증명을 누르면 상세 정보를 볼 수 있어요)</caption>
      <thead>
        <tr>
          <th scope="col">자격증</th>
          <th scope="col">분야</th>
          <th scope="col">응시 상태</th>
          <th scope="col">난이도</th>
          <th scope="col">시행 기관</th>
          <th scope="col">시험 일정</th>
        </tr>
      </thead>
      <tbody>
        {list.map((item) => {
          const c = item.cert;
          const ok = item.status === "응시 가능";
          return (
            <tr key={c.id}>
              <th scope="row">
                <Link
                  data-cert-id={c.id}
                  to={`/detail${buildQuery(filters, { id: c.id })}`}
                  onClick={(e) => handleClick(e, c.id)}
                >
                  {c.name}
                </Link>
              </th>
              <td>{c.category.join(" · ")}</td>
              <td>
                <span className={`status ${ok ? "ok" : "check"}`}>
                  <span aria-hidden="true">{ok ? "✓ " : "? "}</span>
                  {item.status}
                </span>
              </td>
              <td>{c.difficulty ? c.difficulty : "산정 중"}</td>
              <td>{show(c.issuer)}</td>
              <td>{show(c.schedule)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
