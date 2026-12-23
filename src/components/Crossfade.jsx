import { useEffect, useRef, useState } from "react";

const FADE_MS = 450; // styles/theme.css의 .xfade 시간과 같게

// 크로스 디졸브: id가 바뀌면 전 내용은 그 자리에서 흐려지고, 새 내용은 동시에 나타납니다.
// 전 내용은 겹쳐 놓기만 하고(자리를 차지하지 않음) 누르거나 읽을 수 없게 한 뒤, 다 흐려지면 지웁니다.
export default function Crossfade({ id, className = "", children }) {
  const [now, setNow] = useState(id);
  const [old, setOld] = useState(null); // 사라지는 중인 전 내용 { id, children }
  const lastRef = useRef(children); // 바뀌기 직전에 보이던 내용

  if (now !== id) {
    setOld({ id: now, children: lastRef.current });
    setNow(id);
  }
  useEffect(() => { lastRef.current = children; });
  useEffect(() => {
    if (!old) return undefined;
    const timer = setTimeout(() => setOld(null), FADE_MS);
    return () => clearTimeout(timer);
  }, [old]);

  return (
    <>
      {old && old.id !== id && <div key={old.id} className={`xfade is-out ${className}`} aria-hidden="true" inert>{old.children}</div>}
      <div key={id} className={`xfade ${className}`}>{children}</div>
    </>
  );
}
