import { Routes, Route, Navigate } from "react-router-dom";
import IndexPage from "./pages/IndexPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import CertsPage from "./pages/CertsPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";
import "./styles/theme.css"; // 민규 디자인 B(말랑 스티커): 페이지 CSS 뒤에 불러와 선·그림자·색만 덮어씀

// 화면 주소: / (index) · /home · /certs · /detail?id=값
// 화면은 4개로 확정(2026-12-18 팀 회의). /home 의 세부 구성은 팀 확인 후 정합니다.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/certs" element={<CertsPage />} />
      <Route path="/detail" element={<DetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
