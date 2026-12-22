import { Link } from "react-router-dom";
import { findCert } from "../data/certs.js";
import { buildQuery } from "../lib/filter.js";

// 조건이 1개도 없을 때(건너뛰고 온 경우): 6개 카드 대신 이 안내를 보여 줍니다.
export function FilterNone({ onPick }) {
  return (
    <section className="empty filter-none">
      <div className="character" aria-hidden="true">캐릭터</div>
      <h2 className="empty-title">아직 고른 조건이 없어요</h2>
      <p className="bubble">지금은 추천해드릴 게 없어요. 조건을 1개라도 고르시면 바로 추천해드릴게요!</p>
      <button type="button" className="btn" onClick={onPick}>조건 고르기</button>
    </section>
  );
}

// 결과 없음 화면 아래 "다른 자격증 둘러보기" 2줄 (와이어프레임: SQLD, ADsP)
const OTHER_IDS = ["sqld", "adsp"];

// 조건은 있는데 맞는 자격증이 없을 때
export function NoResult({ onChange, onShowAll, onOpen, filters }) {
  const others = OTHER_IDS.map(findCert).filter(Boolean);

  function handleClick(e, id) {
    // 일반 클릭은 팝업, 새 탭·보조키 클릭은 원래 링크(/detail)대로 이동합니다.
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(id, e.currentTarget);
  }

  return (
    <section className="empty no-result">
      <h2 className="empty-title">조건에 맞는 자격증이 없어요</h2>
      <p>조건을 바꾸거나 처음부터 다시 골라 보세요.</p>
      <button type="button" className="btn" onClick={onChange}>조건 바꾸기</button>
      <button type="button" onClick={onShowAll}>전체 보기</button>
      <Link className="link-btn" to="/">처음부터 다시 고르기</Link>

      <h3>다른 자격증 둘러보기</h3>
      <ul className="browse-list">
        {others.map((c) => (
          <li key={c.id}>
            <Link to={`/detail${buildQuery(filters, { id: c.id })}`} onClick={(e) => handleClick(e, c.id)}>
              <span>{c.name}</span>
              <small>{c.category.join(" · ")}</small>
              <span aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 없는 id로 들어왔을 때 (/detail 전체 화면이라 제목은 h1)
export function NotFound({ backTo }) {
  return (
    <div className="empty">
      <h1 className="empty-title">찾을 수 없는 자격증이에요</h1>
      <p>주소가 잘못되었거나 없는 자격증이에요.</p>
      <Link className="btn" to={backTo}>추천 목록으로</Link>
    </div>
  );
}
