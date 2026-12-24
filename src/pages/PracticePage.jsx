import Header from "../components/common/Header.jsx";
import "../styles/practice.css";

// 연습 문제 (2차, 담당: 4번 연습 문제)
// - 배경은 추천 자격증 화면과 같은 파스텔 배경 (theme.css의 body에 있어서 따로 넣지 않아요)
// - 할 일(E1~E3): 자격증별 박스 접고 펼치기, D-30부터 하루 3문제, 맨 아래 공식 문제 링크
// - 문제는 data/quiz/index.js의 QUIZ에서 가져와요.
export default function PracticePage() {
  return (
    <>
      <Header />
      <main className="practice-main">
        <h1>연습 문제</h1>
        <section className="practice-card">
          <p>연습 문제를 준비하고 있어요.</p>
        </section>
      </main>
    </>
  );
}
