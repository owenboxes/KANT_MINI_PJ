import { Routes, Route } from "react-router-dom";
import IndexPage from "./pages/IndexPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import CertsPage from "./pages/CertsPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";

// 화면 주소: / (index) · /home · /certs · /detail?id=값
// /home 은 PRD에 없는 4번째 화면이라 팀 확인 전입니다. (1차에서는 항상 index에서 시작)
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/certs" element={<CertsPage />} />
      <Route path="/detail" element={<DetailPage />} />
      <Route path="*" element={<IndexPage />} />
    </Routes>
  );
}
