import { useEffect } from "react";
import { prefersCalm } from "./motion.js";

const CLOSE_AT = 120; // 이만큼(px) 넘게 내리면 닫힘
const FLICK = 0.5; // 짧아도 이 속도(px/ms)보다 빠르게 내리면 닫힘

const matches = (query) => window.matchMedia(query).matches;

// 휴대폰에서 팝업 내용이 맨 위일 때 손가락으로 내리면 팝업이 따라 내려가고, 충분히 내리면 닫힙니다.
// 내용이 맨 위가 아니면 평소처럼 스크롤만 됩니다. 스크롤되는 상자에는 "soft-scroll" 클래스가 있어야 해요.
export default function useSwipeClose(dialogRef) {
  useEffect(() => {
    const dialog = dialogRef.current;
    let start = null; // 손가락을 댄 자리. 닫기 동작이 아니라고 판단하면 null
    let pull = 0; // 지금까지 내린 거리
    let recent = []; // 손을 떼기 직전 속도를 재려고 최근 0.1초의 위치만 모아 둠
    let closing = false;

    function onStart(e) {
      start = null;
      pull = 0;
      if (closing || e.touches.length !== 1 || !matches("(max-width: 37.5rem)")) return;
      const box = e.target.closest(".soft-scroll");
      if (box && box.scrollTop > 0) return;
      if (document.documentElement.classList.contains("is-sheet") && window.scrollY > 0) return; // 페이지처럼 스크롤 중
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      recent = [{ y: 0, time: e.timeStamp }];
    }

    function onMove(e) {
      if (!start) return;
      if (e.touches.length !== 1) { onEnd(); return; }
      const x = e.touches[0].clientX - start.x;
      const y = e.touches[0].clientY - start.y;
      if (!pull) {
        if (x === 0 && y === 0) return;
        if (y <= Math.abs(x)) { start = null; return; } // 위로 올리거나 옆으로 밀면 평소 스크롤
      }
      e.preventDefault(); // 스크롤이나 새로고침 대신 팝업을 움직임
      pull = Math.max(1, y);
      recent = [...recent.filter((r) => e.timeStamp - r.time < 100), { y: pull, time: e.timeStamp }];
      dialog.classList.add("is-pulling");
      dialog.style.transform = `translateY(${pull}px)`;
    }

    async function onEnd(e) {
      const from = start;
      const moved = pull;
      start = null;
      pull = 0;
      if (!from || !moved) return;

      const speed = e ? (moved - recent[0].y) / Math.max(1, e.timeStamp - recent[0].time) : 0;
      const close = e?.type === "touchend" && (moved > CLOSE_AT || (moved > 40 && speed > FLICK));
      closing = close;
      if (!prefersCalm()) {
        await dialog.animate(
          [{ transform: `translateY(${moved}px)` }, { transform: close ? "translateY(100vh)" : "none" }],
          { duration: 200, easing: "ease-out", fill: "forwards" }
        ).finished.then((a) => { if (close) dialog.close(); a.cancel(); }, () => {});
      } else if (close) dialog.close();
      closing = false;
      if (start) return; // 돌아오는 사이에 다시 끌기 시작한 경우
      dialog.classList.remove("is-pulling");
      dialog.style.transform = "";
    }

    dialog.addEventListener("touchstart", onStart, { passive: true });
    dialog.addEventListener("touchmove", onMove, { passive: false }); // preventDefault를 쓰려면 passive가 아니어야 함
    dialog.addEventListener("touchend", onEnd);
    dialog.addEventListener("touchcancel", onEnd);
    return () => {
      dialog.removeEventListener("touchstart", onStart);
      dialog.removeEventListener("touchmove", onMove);
      dialog.removeEventListener("touchend", onEnd);
      dialog.removeEventListener("touchcancel", onEnd);
    };
  }, [dialogRef]);
}
