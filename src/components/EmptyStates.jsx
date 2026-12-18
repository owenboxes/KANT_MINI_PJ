import { Link } from "react-router-dom";

// 필터가 1개도 없을 때(건너뛰고 온 경우): 6개 카드 대신 이 안내를 보여 줍니다.
export function FilterNone({ onPick }) {
  return (
    <section className="empty filter-none">
      <div className="character" aria-hidden="true">캐릭터</div>
      <p className="bubble">지금은 추천해드릴 게 없어요. 필터를 1개라도 설정해주시면 바로 추천해드릴게요!</p>
      <button type="button" className="btn" onClick={onPick}>조건 고르기</button>
    </section>
  );
}

// 조건은 있는데 맞는 자격증이 없을 때
export function NoResult({ onChange }) {
  return (
    <section className="empty no-result">
      <p className="empty-title">조건에 맞는 자격증이 없어요</p>
      <p>조건을 바꾸거나 처음부터 다시 골라 보세요.</p>
      <button type="button" className="btn" onClick={onChange}>조건 바꾸기</button>
      <Link className="link-btn" to="/">처음부터 다시 고르기</Link>
    </section>
  );
}

// 없는 id로 들어왔을 때
export function NotFound({ backTo }) {
  return (
    <div className="empty">
      <p className="empty-title">찾을 수 없는 자격증이에요</p>
      <p>주소가 잘못되었거나 없는 자격증이에요.</p>
      <Link className="btn" to={backTo}>추천 목록으로</Link>
    </div>
  );
}
