import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./styles/base.css"; // 공통 스타일을 맨 먼저 (페이지 CSS·theme.css가 그 위를 덮도록)
import IndexPage from "./pages/IndexPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import CertsPage from "./pages/CertsPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";
import MyPage from "./pages/MyPage.jsx";
import PracticePage from "./pages/PracticePage.jsx";
import useUser from "./lib/useUser.js";
import "./styles/theme.css"; // 민규 디자인 B(말랑 스티커): 페이지 CSS 뒤에 불러와 선·그림자·색만 덮어씀

// 화면 주소: / (index) · /home · /certs · /detail?id=값 · /mypage · /practice (뒤의 두 개는 2차)
// 화면은 4개로 확정(2026-12-18 팀 회의). /home 의 세부 구성은 팀 확인 후 정합니다.
export default function App() {
  // 12/23 민규: 질문 도중에 로고를 눌러도 첫 화면(로고 오프닝)부터 다시 시작하도록,
  // 이동할 때마다 바뀌는 location.key를 IndexPage의 key로 줘서 새로 그리게 해요.
  const location = useLocation();
  // 로그인해서 계정의 조건으로 바뀌면, 조건을 쓰는 화면을 새로 그려요.
  const { filtersVersion } = useUser();
  return (
    <Routes>
      <Route path="/" element={<IndexPage key={location.key} />} />
      <Route path="/home" element={<HomePage key={filtersVersion} />} />
      <Route path="/certs" element={<CertsPage key={filtersVersion} />} />
      <Route path="/detail" element={<DetailPage />} />
      <Route path="/mypage" element={<MyPage />} />
      <Route path="/practice" element={<PracticePage key={filtersVersion} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
