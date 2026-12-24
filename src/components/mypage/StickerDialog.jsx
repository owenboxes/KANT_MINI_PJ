import { useEffect, useRef, useState } from "react";
import { findCert } from "../../data/certs.js";
import { certImage } from "../../lib/certImages.js";
import { keepPageWidth } from "../../lib/softScroll.js";
import { FIRST_DAY, dateError, dateText, shortName, stageNote, todayText } from "../../lib/stickers.js";

// 스티커를 누르면 나오는 창. 취득한 날짜를 입력해야 스티커를 받을 수 있어요.
// - 아직 없는 스티커: 날짜 입력 → "스티커 받기"
// - 이미 딴 스티커: 날짜 고치기, "스티커 빼기"
// date: 저장된 날짜 "2026-11-20". 날짜를 모르면 ""
export default function StickerDialog({ id, owned, date, onSave, onRemove, onClose }) {
  const ref = useRef(null);
  const cert = findCert(id);
  const [value, setValue] = useState(date);
  const [unknown, setUnknown] = useState(owned && !date); // "날짜가 기억나지 않아요"
  const problem = unknown ? "" : dateError(value);
  const ready = unknown || (value !== "" && !problem);
  const note = stageNote(cert);

  useEffect(() => {
    keepPageWidth();
    ref.current.showModal();
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!ready) return;
    onSave(unknown ? "" : value);
    ref.current.close();
  }
  function remove() {
    onRemove();
    ref.current.close();
  }

  return (
    <dialog ref={ref} className="mypage-dialog" aria-labelledby="sticker-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <form onSubmit={submit}>
        <div className="mypage-dialog-cert">
          <img src={certImage(cert)} width="256" height="256" alt="" />
          <div>
            <h2 id="sticker-title">{owned ? shortName(cert) : `${shortName(cert)} 자격증을 취득했나요?`}</h2>
            <p>{owned ? (date ? `${dateText(date)}에 땄어요` : "취득한 날짜를 아직 적지 않았어요") : note}</p>
          </div>
        </div>
        <label className="mypage-date">
          취득한 날짜
          <input type="date" value={value} min={FIRST_DAY} max={todayText()} disabled={unknown} aria-describedby="sticker-problem" onChange={(e) => setValue(e.target.value)} />
        </label>
        <label className="mypage-unknown">
          <input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} />
          날짜가 기억나지 않아요
        </label>
        <p id="sticker-problem" className="mypage-error" role="status">{problem}</p>
        <div className="mypage-dialog-buttons">
          {owned
            ? <button type="button" className="btn-sub is-danger" onClick={remove}>스티커 빼기</button>
            : <button type="button" className="btn-sub" onClick={() => ref.current.close()}>취소</button>}
          <button type="submit" className="btn" disabled={!ready}>{owned ? "날짜 저장" : "스티커 받기"}</button>
        </div>
      </form>
      <button type="button" className="dialog-close" aria-label="닫기" title="닫기" onClick={() => ref.current.close()}>✕</button>
    </dialog>
  );
}
