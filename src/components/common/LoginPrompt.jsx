import { useState } from "react";
import { login } from "../../lib/userStore.js";
import "../../styles/login.css";

// 로그인이 필요한 곳에 넣는 안내 상자: 마이페이지, 홈의 흐린 카드 위, 연습 문제, 헤더의 로그인 창이 같이 씁니다.
// 담당: 영성. 문구를 바꾸려면 text를 넘기세요. 예: <LoginPrompt text="로그인하면 매일 3문제씩 풀 수 있어요" />
// 로그인 버튼 아래에 다른 버튼을 더 넣으려면 <LoginPrompt>…</LoginPrompt> 사이에 넣으세요. (홈의 "예시 보기")
// 저장 안내를 옆에 따로 보여 줄 때는 note={false}로 뺄 수 있어요. 안내 없이 로그인만 두지는 마세요.
export const LOGIN_NOTE = "이름, 이메일과 내가 등록한 자격증·공부 기록을 저장해요. 마이페이지에서 언제든 모두 지울 수 있어요.";
export default function LoginPrompt({ text = "로그인하면 이용할 수 있어요", note = true, children }) {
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
      {children}
      <p className="login-error" role="status">{message}</p>
      {note && <p className="login-note">{LOGIN_NOTE}</p>}
    </div>
  );
}
