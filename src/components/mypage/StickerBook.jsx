import { useEffect, useRef, useState } from "react";
import useUser from "../../lib/useUser.js";
import { addOwnedCert, removeOwnedCert } from "../../lib/userStore.js";
import { findCert } from "../../data/certs.js";
import { certImage } from "../../lib/certImages.js";
import { buildQuery, countFilters } from "../../lib/filter.js";
import { readLastFilters } from "../../lib/lastFilters.js";
import { pickedIds, recommend } from "../../lib/myCerts.js";
import { keepPageWidth } from "../../lib/softScroll.js";
import useMyCerts from "../../lib/useMyCerts.js";
import { shortName, stickerOrder, stickerState } from "../../lib/stickers.js";
import StickerDialog from "./StickerDialog.jsx";

const PHONE = "(max-width: 48rem)"; // mypage.css와 같게
const TOAST_MS = 5000; // "되돌리기" 안내가 보이는 시간
const PER_PAGE = { pc: 10, phone: 12 }; // PC 5개 × 2줄, 휴대폰 3개 × 4줄

// 이름이 길어 두 줄이 될 때 "기능/사"가 아니라 "웹디자인개발/기능사"로 나뉘게, 끊어도 되는 자리(보이지 않는 글자)를 넣음
const foldName = (name) => name.replace(/(산업기사|기능사|전문가|기사)$/, "\u200b$1");

// 추천 자격증 화면에 보이는 자격증 id를 같은 순서로 (홈의 여정과 같은 계산)
function picksOf(my, owned) {
  const filters = readLastFilters();
  if (countFilters(filters) === 0) return [];
  return pickedIds(recommend(filters, owned).ready.map((item) => item.cert.id), my, buildQuery(filters), owned);
}

function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const media = window.matchMedia(PHONE);
    const check = () => setPhone(media.matches);
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, []);
  return phone;
}

// 자격증 스티커 30종. 누르면 창이 열리고, 취득한 날짜를 적으면 등록됩니다.
// 모든 쪽을 옆으로 이어 붙인 띠를 밀어서 넘겨요. 휴대폰에서는 손가락으로도 넘길 수 있어요.
export default function StickerBook() {
  const { ownedCerts, ownedDates } = useUser();
  const { my } = useMyCerts();
  const [picks] = useState(() => picksOf(my, ownedCerts)); // 추천 자격증
  const [order] = useState(() => stickerOrder(ownedCerts, picks)); // 추천 자격증을 맨 앞에 모음. 누를 때마다 자리가 바뀌면 헷갈려서, 순서는 들어올 때 한 번만 정함
  const [page, setPage] = useState(0);
  const [last, setLast] = useState(null); // 방금 바꾼 스티커 { text, before: { id, owned, date } }
  const [openId, setOpenId] = useState(null); // 창을 연 스티커
  const [message, setMessage] = useState("");
  const timer = useRef(0);

  // "되돌리기" 안내는 잠깐 보였다가 사라짐. 마우스나 키보드로 머무는 동안에는 사라지지 않음
  const stopTimer = () => clearTimeout(timer.current);
  function startTimer() {
    stopTimer();
    timer.current = setTimeout(() => setLast(null), TOAST_MS);
  }
  useEffect(() => {
    if (last) startTimer();
    return stopTimer;
  }, [last]); // eslint-disable-line react-hooks/exhaustive-deps

  const track = useRef(null);
  const target = useRef(null); // 화살표로 넘기는 중인 쪽. 지나가는 동안 쪽 번호가 흔들리지 않게
  const pageRef = useRef(page); // 창 크기가 바뀔 때 보던 쪽을 알기 위해
  pageRef.current = page;
  const phone = usePhone();

  const per = phone ? PER_PAGE.phone : PER_PAGE.pc;
  const pages = Array.from({ length: Math.ceil(order.length / per) }, (_, i) => order.slice(i * per, i * per + per));

  // 창 크기가 바뀌면 보던 쪽에 다시 맞춤
  useEffect(() => {
    const el = track.current;
    const fit = new ResizeObserver(() => { el.scrollLeft = pageRef.current * el.clientWidth; });
    fit.observe(el);
    return () => fit.disconnect();
  }, []);

  function go(next) {
    if (next < 0 || next >= pages.length) return;
    target.current = next;
    setPage(next);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollTo({ left: next * track.current.clientWidth, behavior: calm ? "auto" : "smooth" });
  }
  function onScroll() {
    const el = track.current;
    const now = Math.round(el.scrollLeft / el.clientWidth);
    if (target.current !== null) {
      if (Math.abs(el.scrollLeft - target.current * el.clientWidth) < 2) target.current = null;
      return;
    }
    setPage(now);
  }
  const letGo = () => { target.current = null; }; // 손이나 휠로 직접 넘기기 시작함

  const dateOf = (id) => ownedDates[id] || "";
  const store = (id, owned, date) => (owned ? addOwnedCert(id, date) : removeOwnedCert(id));

  async function change(id, owned, date, text) {
    const before = { id, owned: ownedCerts.includes(id), date: dateOf(id) };
    setMessage("");
    setLast({ text, before });
    if (!(await store(id, owned, date))) fail();
  }
  async function undo() {
    const { id, owned, date } = last.before;
    setLast(null);
    if (!(await store(id, owned, date))) fail();
  }
  function fail() {
    setLast(null);
    setMessage("저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.");
  }
  function onSave(date) {
    if (!ownedCerts.includes(openId)) change(openId, true, date, "자격증 취득을 축하드립니다!");
    else if (date !== dateOf(openId)) change(openId, true, date, "취득한 날짜를 바꿨어요");
  }

  const arrow = (step, name, path) => (
    <button type="button" className={`mypage-arrow is-${step < 0 ? "prev" : "next"}`} aria-label={name} aria-disabled={!pages[page + step]} onClick={() => go(page + step)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
    </button>
  );

  return (
    <section className="mypage-book" aria-labelledby="mypage-stickers">
      <div className="mypage-book-head">
        <h2 id="mypage-stickers">자격증 스티커</h2>
        <p>스티커를 누르면 등록하거나 고칠 수 있어요</p>
        <p className="mypage-rule">여기에 추가한 자격증은 추천 조건에 자동으로 적용돼요. 조건 칸에는 따로 표시되지 않아요.</p>
      </div>
      <div className="mypage-where">
        {pages.map((ids, i) => <i key={ids[0]} className={i === page ? "on" : ""} />)}
        <span aria-live="polite">{page + 1} / {pages.length}</span>
      </div>
      {arrow(-1, "이전 스티커", "M15 5l-7 7 7 7")}
      <div ref={track} className="mypage-track" onScroll={onScroll} onPointerDown={letGo} onWheel={letGo}>
        {pages.map((ids, i) => (
          <div key={ids[0]} className="mypage-page" role="group" aria-label={`스티커 ${i + 1}쪽`} inert={i !== page}>
            {ids.map((id) => {
              const cert = findCert(id);
              const { kind, label } = stickerState(id, ownedCerts, picks);
              return (
                <button key={id} type="button" className={`mypage-sticker is-${kind}`} aria-haspopup="dialog" onClick={() => { keepPageWidth(); setOpenId(id); }}>
                  <img src={certImage(cert)} width="256" height="256" alt="" />
                  <strong>{foldName(shortName(cert))}</strong>
                  <span>{kind === "own" && dateOf(id) ? `${dateOf(id).slice(2).replaceAll("-", ".")} 취득` : label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {arrow(1, "다음 스티커", "M9 5l7 7-7 7")}
      <div className="mypage-undo" role="status">
        {last && <div className="undo-bar" onPointerEnter={stopTimer} onPointerLeave={startTimer} onFocus={stopTimer} onBlur={startTimer}><span>{last.text}</span><button type="button" onClick={undo}>되돌리기</button></div>}
        {message && <p className="mypage-error">{message}</p>}
      </div>
      {openId && (
        <StickerDialog
          key={openId} id={openId} owned={ownedCerts.includes(openId)} date={dateOf(openId)} onSave={onSave}
          onRemove={() => change(openId, false, "", `${shortName(findCert(openId))} 스티커를 뺐어요`)}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
}
