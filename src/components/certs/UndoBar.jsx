import { useEffect, useRef } from "react";

const SHOW_MS = 5000;

// 카드를 뺀 뒤 화면 아래에 잠깐 나오는 "되돌리기". 마우스나 키보드로 머무는 동안에는 사라지지 않아요.
// item: { id, name } 또는 null
export default function UndoBar({ item, onUndo, onClose }) {
  const timer = useRef(0);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const stop = () => clearTimeout(timer.current);
  function start() {
    stop();
    timer.current = setTimeout(() => closeRef.current(), SHOW_MS);
  }
  useEffect(() => {
    if (item) start();
    return stop;
  }, [item]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="undo-area" role="status">
      {item && (
        <div className="undo-bar" onPointerEnter={stop} onPointerLeave={start} onFocus={stop} onBlur={start}>
          <span>{item.name} 뺐어요</span>
          <button type="button" onClick={onUndo}>되돌리기</button>
        </div>
      )}
    </div>
  );
}
