// 첫 화면(index)은 스크롤바가 없어서 화면이 스크롤바 폭만큼 넓어요 (담당: 영성).
// 로그인 버튼과 로고가 다른 화면과 같은 자리에 오도록, 비워 둘 폭을 CSS 변수 --bar-room에 적어 둡니다.
// 스크롤바가 화면 위에 겹쳐 뜨는 휴대폰·맥에서는 폭이 0이라 아무것도 바뀌지 않아요.
import { useLayoutEffect } from "react";

function scrollbarWidth() {
  const box = document.createElement("div");
  box.style.cssText = "position:absolute;visibility:hidden;width:100px;height:100px;overflow:scroll";
  document.body.append(box);
  const width = box.offsetWidth - box.clientWidth;
  box.remove();
  return width;
}

export default function useScrollbarRoom() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    // 창이 낮아서 스크롤바가 이미 보이면 자리를 또 비우지 않음
    const update = () => {
      const shown = window.innerWidth - root.clientWidth;
      root.style.setProperty("--bar-room", `${Math.max(0, scrollbarWidth() - shown)}px`);
    };
    update();
    const observer = new ResizeObserver(update); // 창 크기나 스크롤바가 바뀔 때마다 다시 계산
    observer.observe(root);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--bar-room");
    };
  }, []);
}
