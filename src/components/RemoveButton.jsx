// 카드 오른쪽 위 물방울 모양 "빼기" 버튼. 마우스를 올리면 나오고, 터치 화면에서는 늘 보입니다.
export default function RemoveButton({ name, onRemove }) {
  return (
    <button type="button" className="minus" aria-label={`${name} 빼기`} title="빼기" onClick={onRemove}>
      <span className="goo" aria-hidden="true">
        <span className="bead" /><span className="spray" /><span className="drop" />
      </span>
      <svg className="bar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#861C2B" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
    </button>
  );
}

// 물방울이 서로 붙어 보이게 하는 효과. 화면에 한 번만 넣으면 됩니다.
export function DropGooFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="dropGoo" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b" />
          <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}
