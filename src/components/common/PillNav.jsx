import { useLayoutEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { prefersCalm } from "../../lib/motion.js";
import "../../styles/pillNav.css";

// 헤더의 알약 메뉴. 담당: 영성
// 지금 메뉴를 표시하는 보라 알약(.pill-thumb)이 이전 메뉴에서 새 메뉴로 미끄러집니다.
// 헤더는 화면마다 새로 그려지므로, 알약이 마지막에 있던 자리를 last에 기억했다가 거기서부터 움직입니다.
const MENU = [["/home", "홈"], ["/certs", "추천 자격증"], ["/practice", "연습 문제"]];
const MS = 560;       // 움직이는 시간. 바꾸면 빠르기가 달라져요
const LEAD = 15;      // 가는 쪽 끝의 빠르기 (클수록 빠름)
const TRAIL = 10.5;   // 따라오는 쪽 끝의 빠르기. LEAD와 차이가 클수록 젤리처럼 더 늘어남
let last = null;      // { left, right, nav: 메뉴 전체 폭 }

// 용수철처럼 빠르게 출발해 부드럽게 멈추는 곡선 (0 → 1). 튕겨서 되돌아오지는 않음
const settle = (t, speed) => 1 - (1 + speed * t) * Math.exp(-speed * t);

function slide(thumb, from, to) {
  const goingRight = to.left > from.left;
  const steps = 32;
  const at = (a, b, k, speed) => a + (b - a) * (settle((MS / 1000) * k, speed) / settle(MS / 1000, speed));
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const left = at(from.left, to.left, i / steps, goingRight ? TRAIL : LEAD);
    const right = at(from.right, to.right, i / steps, goingRight ? LEAD : TRAIL);
    return { transform: `translateX(${left}px)`, width: `${right - left}px` };
  });
  thumb.animate(frames, { duration: MS });
}

export default function PillNav() {
  const { pathname } = useLocation();
  const nav = useRef(null);
  const thumb = useRef(null);

  useLayoutEffect(() => {
    const box = nav.current;
    const pill = thumb.current;
    const target = () => {
      const on = box.querySelector("a.on");
      return on && { left: on.offsetLeft, right: on.offsetLeft + on.offsetWidth, nav: box.offsetWidth };
    };
    const put = () => {
      const to = target();
      pill.hidden = !to; // 마이페이지처럼 메뉴에 없는 화면
      if (!to) return null;
      pill.style.transform = `translateX(${to.left}px)`;
      pill.style.width = `${to.right - to.left}px`;
      return to;
    };

    const to = put();
    const calm = prefersCalm();
    if (to && last && !calm && Math.abs(last.nav - to.nav) < 8 && Math.abs(last.left - to.left) > 1) slide(pill, last, to);

    // 화면 폭이나 글꼴이 바뀌면 자리를 다시 맞춤 (움직임 없이)
    const watch = new ResizeObserver(put);
    box.querySelectorAll("a").forEach((a) => watch.observe(a));

    return () => { // 화면을 떠날 때 지금 보이는 자리를 기억. 움직이는 중에 또 눌러도 그 자리에서 이어짐
      watch.disconnect();
      if (pill.hidden) { last = null; return; }
      const base = box.getBoundingClientRect().left + box.clientLeft;
      const now = pill.getBoundingClientRect();
      last = { left: now.left - base, right: now.right - base, nav: box.offsetWidth };
    };
  }, [pathname]);

  return (
    <nav className="pill-nav" aria-label="주요 메뉴" ref={nav}>
      <span className="pill-thumb" aria-hidden="true" ref={thumb} />
      {MENU.map(([to, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "on" : "")}>{label}</NavLink>
      ))}
    </nav>
  );
}
