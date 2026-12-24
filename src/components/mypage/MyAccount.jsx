import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useUser from "../../lib/useUser.js";
import { deleteAccount, logout } from "../../lib/userStore.js";
import { keepPageWidth } from "../../lib/softScroll.js";

// 마이페이지 맨 아래: 이메일, 로그아웃, 회원 탈퇴
export default function MyAccount() {
  const { user } = useUser();
  const navigate = useNavigate();
  const dialog = useRef(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function onLogout() {
    navigate("/certs"); // 마이페이지에서 로그아웃하면 추천 자격증으로 (PRD_2차)
    logout();
  }
  function ask() {
    setMessage("");
    keepPageWidth();
    dialog.current.showModal();
  }
  // 구글 창으로 본인인지 한 번 더 확인한 뒤 기록과 계정을 모두 지움
  async function onDelete() {
    setBusy(true);
    setMessage("");
    const problem = await deleteAccount();
    if (!problem) return navigate("/certs");
    setBusy(false);
    setMessage(problem);
  }

  return (
    <section className="mypage-account" aria-labelledby="mypage-account">
      <div>
        <h2 id="mypage-account">내 계정</h2>
        <p>{user.email} · 구글로 로그인했어요</p>
      </div>
      <div className="mypage-account-buttons">
        <button type="button" className="btn-sub" onClick={onLogout}>로그아웃</button>
        <button type="button" className="btn-sub is-danger" onClick={ask}>회원 탈퇴</button>
      </div>
      <dialog ref={dialog} className="mypage-dialog" aria-labelledby="mypage-leave" onCancel={(e) => busy && e.preventDefault()}>
        <h2 id="mypage-leave">정말 탈퇴할까요?</h2>
        <p>모은 스티커, 직접 담은 자격증, 공부 기록과 계정을 모두 지워요. 지운 기록은 되돌릴 수 없어요.</p>
        <p>본인 확인을 위해 구글 창이 한 번 더 열려요.</p>
        <p className="mypage-error" role="status">{message}</p>
        <div className="mypage-dialog-buttons">
          <button type="button" className="btn-sub" onClick={() => dialog.current.close()} disabled={busy}>취소</button>
          <button type="button" className="btn-sub is-danger" onClick={onDelete} disabled={busy}>{busy ? "지우는 중…" : "탈퇴하기"}</button>
        </div>
      </dialog>
    </section>
  );
}
