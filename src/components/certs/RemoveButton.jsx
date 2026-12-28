import { useEffect, useRef } from "react";
import { prefersCalm } from "../../lib/motion.js";

// 물방울의 빛이 나오는 순간부터 마우스 쪽을 바라보게 합니다. (터치·움직임 줄이기에서는 10시 방향 그대로)
function useLightFollow(buttonRef) {
  useEffect(() => {
    const button = buttonRef.current;
    const card = button.parentElement;
    const drop = button.querySelector(".drop");

    function aim(e) {
      if (e.pointerType !== "mouse" || prefersCalm()) return;
      const r = button.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      const far = Math.max(Math.hypot(x, y), 17); // 물방울 반지름 17px 밖이면 빛은 가장자리에 머묾
      // 물방울이 왼쪽으로 45도 기울어 있어서, 마우스 방향을 그만큼 되돌려 계산해요.
      const turn = Math.SQRT1_2;
      drop.style.setProperty("--light-x", `${50 + (32 * (x - y) * turn) / far}%`);
      drop.style.setProperty("--light-y", `${50 + (32 * (x + y) * turn) / far}%`);
    }

    card.addEventListener("pointerenter", aim);
    card.addEventListener("pointermove", aim);
    return () => {
      card.removeEventListener("pointerenter", aim);
      card.removeEventListener("pointermove", aim);
    };
  }, [buttonRef]);
}

// 카드 오른쪽 위 물방울 모양 "빼기" 버튼. 마우스를 올리면 나오고, 터치 화면에서는 늘 보입니다.
export default function RemoveButton({ name, onRemove }) {
  const ref = useRef(null);
  useLightFollow(ref);
  return (
    <button ref={ref} type="button" className="minus" aria-label={`${name} 빼기`} onClick={onRemove}>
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
