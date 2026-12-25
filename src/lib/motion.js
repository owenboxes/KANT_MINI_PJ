// 기기에서 "동작 줄이기"를 켠 사람인지. 켰으면 움직임 없이 바로 보여 줍니다. 담당: 영성
export const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
