import { useRef } from "react";
import { certImage } from "../../lib/certImages.js";
import { NEED_CHECK } from "../../lib/filter.js";
import { eligibilityConditions, show } from "../../lib/text.js";

// "자격을 확인하면 볼 수 있어요": 신분·학력만으로 응시 가능한지 알 수 없는 자격증을 추천 목록 아래에 따로 모읍니다.
// 조건 보기 → 상세보기, 추천에 추가 → 위 추천 목록으로 올라갑니다. (빼면 다시 여기로 내려옴)
export default function CheckList({ certs, onOpen, onAdd }) {
  const titleRef = useRef(null);

  // 추가하면 누른 줄이 사라지므로 제목으로 포커스를 옮깁니다.
  function add(id) {
    titleRef.current?.focus({ preventScroll: true });
    onAdd(id);
  }

  return (
    <section className="check-panel" aria-labelledby="check-title">
      <div className="check-head">
        <h2 id="check-title" ref={titleRef} tabIndex={-1}>자격을 확인하면 볼 수 있어요</h2>
        <span className="status check">{NEED_CHECK}!</span>
        <span className="check-count">{certs.length}개</span>
      </div>
      <p className="check-sub">조건 중 하나에 해당하면 추천 목록에 추가해 보세요</p>
      <ul className="check-list">
        {certs.map((c) => {
          const { items } = eligibilityConditions(c.eligibility);
          return (
            <li key={c.id}>
              {certImage(c) && <img src={certImage(c)} width="256" height="256" alt="" />}
              <div className="check-info">
                <strong>{c.name}</strong>
                <span>{items.length > 0 ? items.map((v) => v.replace("+", " + ")).join(" / ") : show(c.eligibility)}</span>
              </div>
              <div className="check-actions">
                <button type="button" className="pick" aria-haspopup="dialog" aria-label={`${c.name} 조건 보기`} onClick={(e) => onOpen(c.id, e.currentTarget)}>조건 보기</button>
                <button type="button" className="pick is-go" aria-label={`${c.name} 추천에 추가`} onClick={() => add(c.id)}>추천에 추가</button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
