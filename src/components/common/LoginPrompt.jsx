import { useState } from "react";
import { login } from "../../lib/userStore.js";
import "../../styles/login.css";

// 로그인이 필요한 곳에 넣는 안내 상자: 마이페이지, 연습 문제, 헤더의 로그인 창이 같이 씁니다.
// 담당: 영성. 문구를 바꾸려면 text를 넘기세요. 예: <LoginPrompt text="로그인하면 매일 3문제씩 풀 수 있어요" />
// 저장 안내(LOGIN_NOTE)는 로그인 버튼과 늘 같이 보여 줘요.
export const LOGIN_NOTE = "이름, 이메일과 고른 조건(신분·관심 분야·학력), 등록한 자격증·공부 기록을 저장해요. 마이페이지에서 언제든 모두 지울 수 있어요.";
export default function LoginPrompt({ text = "로그인하면 이용할 수 있어요" }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function onLogin() {
    setBusy(true);
    setMessage("");
    setMessage(await login());
    setBusy(false);
  }

  return (
    <div className="login-prompt">
      <p className="login-title">{text}</p>
      <button type="button" className="btn" onClick={onLogin} disabled={busy}>{busy ? "로그인하는 중…" : "구글로 로그인"}</button>
      <p className="login-error" role="status">{message}</p>
      <p className="login-note">{LOGIN_NOTE}</p>
    </div>
  );
}
