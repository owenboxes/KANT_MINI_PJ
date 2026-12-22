import { Link } from "react-router-dom";
import { findCert } from "../data/certs.js";
import { buildQuery } from "../lib/filter.js";

// 필터가 1개도 없을 때 (와이어프레임 v2 p.2: 말풍선 → 캐릭터 → 조건 고르기 버튼)
export function FilterNone() {
  return (
    <section className="empty filter-none" aria-label="조건 없음 안내">
      <p className="bubble">
        지금은 추천해드릴 게 없어요.<br />
        필터를 1개라도 설정해주시면 바로 추천해드릴게요!
      </p>
      <div className="character" aria-hidden="true">캐릭터</div>
      <Link className="btn" to="/">조건 고르기</Link>
    </section>
  );
}

// 결과 없음 화면 아래 "다른 자격증 둘러보기" 2줄 (와이어프레임 p.2: SQLD, ADsP)
const OTHER_IDS = ["sqld", "adsp"];

export function NoResult({ onShowAll, onOpen, filters }) {
  const others = OTHER_IDS.map(findCert).filter(Boolean);

  function handleClick(e, id) {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(id, e.currentTarget);
  }

  return (
    <section className="empty no-result" aria-label="결과 없음 안내">
      <h2 className="empty-title">조건에 맞는 자격증이 없어요</h2>
      <div className="empty-actions">
        <Link className="btn-sub" to="/">조건 바꾸기</Link>
        <button type="button" className="btn-sub" onClick={onShowAll}>전체 보기</button>
      </div>

      <h3 className="other-title">다른 자격증 둘러보기</h3>
      <ul className="browse-list">
        {others.map((c) => (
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
    </section>
  );
}

// 없는 id로 들어왔을 때 (/detail 전체 화면)
export function NotFound({ backTo }) {
  return (
    <div className="empty">
      <h1 className="empty-title">찾을 수 없는 자격증이에요</h1>
      <p>주소가 잘못되었거나 없는 자격증이에요.</p>
      <Link className="btn" to={backTo}>추천 목록으로</Link>
    </div>
  );
}
