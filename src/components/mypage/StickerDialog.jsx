import { useEffect, useRef, useState } from "react";
import { findCert } from "../../data/certs.js";
import { certImage } from "../../lib/certImages.js";
import { closeOnBackdrop } from "../../lib/softScroll.js";
import { dateText, shortName, stageNote } from "../../lib/stickers.js";
import DatePicker from "./DatePicker.jsx";

// 스티커를 누르면 나오는 창. 취득한 날짜를 입력해야 스티커를 받을 수 있어요.
// - 아직 없는 스티커: 날짜 입력 → "스티커 받기"
// - 이미 딴 스티커: 날짜 고치기, "스티커 빼기"
// date: 저장된 날짜 "2026-11-20". 날짜를 모르면 ""
export default function StickerDialog({ id, owned, date, onSave, onRemove, onClose }) {
  const ref = useRef(null);
  const cert = findCert(id);
  const [value, setValue] = useState(date);
  const [unknown, setUnknown] = useState(owned && !date); // "날짜가 기억나지 않아요"
  const ready = unknown || value !== "";
  const note = stageNote(cert);

  // 스크롤바 폭은 부르는 쪽(StickerBook)에서 창을 열기 전에 재 둠. 열린 뒤에 재면 0이라서 뒤 화면이 옆으로 밀림
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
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
    <dialog ref={ref} className="mypage-dialog" aria-labelledby="sticker-title" onClose={onClose} onClick={closeOnBackdrop}>
      <form onSubmit={submit}>
        <div className="mypage-dialog-cert">
          <img src={certImage(cert)} width="256" height="256" alt="" />
          <div>
            <h2 id="sticker-title">{owned ? shortName(cert) : `${shortName(cert)} 자격증을 취득했나요?`}</h2>
            <p>{owned ? (date ? `${dateText(date)}에 땄어요` : "취득한 날짜를 아직 적지 않았어요") : note}</p>
          </div>
        </div>
        <p id="sticker-date" className="mypage-date">취득한 날짜</p>
        <DatePicker labelId="sticker-date" value={value} onChange={setValue} disabled={unknown} />
        <label className="mypage-unknown">
          <input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} />
          날짜가 기억나지 않아요
        </label>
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
