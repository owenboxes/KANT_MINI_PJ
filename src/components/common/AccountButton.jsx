import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginPrompt from "./LoginPrompt.jsx";
import useUser from "../../lib/useUser.js";
import { logout } from "../../lib/userStore.js";
import { keepPageWidth } from "../../lib/softScroll.js";

// 헤더 오른쪽 버튼. 담당: 영성
// - 로그인 전: "로그인" → 안내 창 → 구글 로그인
// - 로그인 후: 이름 첫 글자 → 마이페이지, 로그아웃
export default function AccountButton() {
  const { status, user } = useUser();
  const [open, setOpen] = useState(false); // 로그인 후 메뉴
  const dialog = useRef(null);
  const box = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => { // 로그인되면 안내 창을 닫음
    if (status === "in" && dialog.current?.open) dialog.current.close();
    if (status !== "in") setOpen(false);
  }, [status]);

  useEffect(() => { // 메뉴 바깥을 누르거나 Esc를 누르면 닫음
    if (!open) return undefined;
    const outside = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  function openLogin() {
    keepPageWidth(); // 창이 열리면 스크롤바가 사라지므로, 그 폭만큼 비워 뒤 화면이 밀리지 않게
    dialog.current.showModal();
  }

  function onLogout() {
    setOpen(false);
    if (pathname === "/mypage") navigate("/certs"); // 마이페이지에서는 추천 자격증으로, 다른 화면에서는 그대로 (PRD_2차)
    logout();
  }

  if (status === "in") {
    return (
      <div className="login-account" ref={box}>
        <button type="button" className="login-btn login-avatar" aria-expanded={open} aria-label={`${user.name} 님 메뉴`} onClick={() => setOpen(!open)}>
          {[...user.name][0]}
        </button>
        {open && (
          <div className="login-menu">
            <p>{user.name} 님</p>
            <Link to="/mypage" onClick={() => setOpen(false)}>마이페이지</Link>
            <button type="button" onClick={onLogout}>로그아웃</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button type="button" className={`login-btn${status === "loading" ? " login-wait" : ""}`} onClick={openLogin}>로그인</button>
      <dialog className="login-dialog" ref={dialog} aria-label="로그인" onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="login-dialog-body">
          <button type="button" className="login-close" aria-label="닫기" onClick={() => dialog.current.close()}>×</button>
          <LoginPrompt text="로그인하고 내 기록을 이어 가요" />
        </div>
      </dialog>
    </>
  );
}
