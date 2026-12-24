import { login } from "../../lib/userStore.js";
import "../../styles/login.css";

// 로그인이 필요한 곳에 넣는 안내 상자: 마이페이지(2번), 홈의 흐린 카드 위(3번), 연습 문제(4번)가 같이 씁니다.
// 담당: 1번(로그인). 문구를 바꾸려면 text를 넘기세요. 예: <LoginPrompt text="로그인하면 매일 3문제씩 풀 수 있어요" />
export default function LoginPrompt({ text = "로그인하면 이용할 수 있어요" }) {
  return (
    <div className="login-prompt">
      <p>{text}</p>
      <button type="button" className="btn" onClick={login}>로그인</button>
    </div>
  );
}
