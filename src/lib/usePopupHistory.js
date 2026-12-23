import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// 팝업을 열 때 같은 주소로 기록을 하나 쌓아서, 뒤로 가기를 누르면 화면이 아니라 팝업만 닫히게 합니다.
// 열림 상태는 location.state.popup 에 있습니다. (예: { name: "detail", id: "sqld" }, { name: "filter" })
export default function usePopupHistory() {
  const { pathname, search, key, state } = useLocation();
  const navigate = useNavigate();
  const popup = state?.popup || null;

  // 기록이 실제로 바뀔 때까지는 다시 쌓거나 되돌리지 않습니다. (빠르게 두 번 눌러도 한 번만)
  const busyRef = useRef(false);
  useEffect(() => { busyRef.current = false; }, [key]);

  function openPopup(next) {
    if (busyRef.current) return;
    busyRef.current = true;
    // 다른 state(목록의 fromSetup 등)는 그대로 둡니다. 사라지면 카드가 다시 움직일 수 있습니다.
    navigate(pathname + search, { state: { ...state, popup: next } });
  }
  // 뒤로 가기로 닫힌 뒤에 불리면 popup이 이미 없어서 아무것도 하지 않습니다.
  function closePopup() {
    if (!popup || busyRef.current) return;
    busyRef.current = true;
    navigate(-1);
  }

  return { popup, openPopup, closePopup };
}
