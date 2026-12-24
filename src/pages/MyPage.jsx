import Header from "../components/common/Header.jsx";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import useUser from "../lib/useUser.js";
import "../styles/mypage.css";

// 마이페이지 (2차, 담당: 2번 자격증)
// - 배경은 추천 자격증 화면과 같은 파스텔 배경 (theme.css의 body에 있어서 따로 넣지 않아요)
// - 할 일(B1): 취득한 자격증 등록·삭제, 안내 문구, 로그아웃, 회원 탈퇴
export default function MyPage() {
  const { status, user } = useUser();

  return (
    <>
      <Header />
      <main className="mypage-main">
        <h1>마이페이지</h1>
        {status === "out" && <LoginPrompt text="로그인하면 마이페이지를 이용할 수 있어요" />}
        {status === "in" && (
          <section className="mypage-card" aria-labelledby="mypage-owned">
            <h2 id="mypage-owned">취득한 자격증</h2>
            <p>{user.name} 님의 자격증 목록이 들어갈 자리예요.</p>
          </section>
        )}
      </main>
    </>
  );
}
