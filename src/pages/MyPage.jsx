import Header from "../components/common/Header.jsx";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import ProfileCard from "../components/mypage/ProfileCard.jsx";
import StickerBook from "../components/mypage/StickerBook.jsx";
import MyAccount from "../components/mypage/MyAccount.jsx";
import useUser from "../lib/useUser.js";
import "../styles/certs.css"; // "되돌리기" 알약(.undo-bar)과 창 닫기 버튼(.dialog-close) 모양을 같이 씀
import "../styles/mypage.css";

// 마이페이지 (2차 B1, 담당: 영성)
// - 배경은 추천 자격증 화면과 같은 파스텔 배경 (theme.css의 body에 있어서 따로 넣지 않아요)
// - 프로필 카드 → 자격증 스티커(취득한 자격증 등록·삭제) → 내 계정
export default function MyPage() {
  const { status } = useUser();

  return (
    <>
      <Header />
      <main className="mypage-main">
        {status !== "in" && <h1>마이페이지</h1>}
        {status === "loading" && <p role="status">로그인 정보를 확인하고 있어요</p>}
        {status === "out" && <LoginPrompt text="로그인하면 마이페이지를 이용할 수 있어요" />}
        {status === "in" && (
          <>
            <ProfileCard />
            <StickerBook />
            <MyAccount />
          </>
        )}
      </main>
    </>
  );
}
