import { useRef } from "react";
import { findCert } from "../../data/certs.js";
import { certImage } from "../../lib/certImages.js";
import { withoutNote } from "../../lib/text.js";

// "추천에서 제외된 자격증": 취득한 자격증보다 등급이 낮아 추천에서 뺀 자격증을 이유와 함께 모읍니다.
// 처음에는 접혀 있어요. "추천에 추가"를 누르면 위 추천 목록으로 올라갑니다. items: [{ cert, by }]
export default function ExcludedList({ items, onOpen, onAdd }) {
  const titleRef = useRef(null);

  return (
    <details className="check-panel excluded-panel">
      <summary ref={titleRef}>
        <h2>추천에서 제외된 자격증</h2>
        <span className="check-count">{items.length}개</span>
      </summary>
      <ul className="check-list">
        {items.map(({ cert: c, by }) => (
          <li key={c.id}>
            {certImage(c) && <img src={certImage(c)} width="256" height="256" alt="" />}
            <div className="check-info">
              <strong>{c.name}</strong>
              <span>이미 취득한 {withoutNote(findCert(by).name)}보다 등급이 낮고, 시험 과목이 일부 겹쳐서 제외했어요</span>
            </div>
            <div className="check-actions">
              <button type="button" className="pick" aria-haspopup="dialog" aria-label={`${c.name} 상세보기`} onClick={(e) => onOpen(c.id, e.currentTarget)}>상세보기</button>
              <button type="button" className="pick is-go" aria-label={`${c.name} 추천에 추가`} onClick={() => { titleRef.current?.focus({ preventScroll: true }); onAdd(c.id); }}>추천에 추가</button>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}
