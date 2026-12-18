import { useLocation, useSearchParams, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import DetailBody from "../components/DetailBody.jsx";
import { NotFound } from "../components/EmptyStates.jsx";
import { findCert } from "../data/certs.js";
import { readFilters, buildQuery, eligibilityStatus } from "../lib/filter.js";
import "../styles/detail.css";

// 상세 화면: /detail?id=값 으로 바로 들어왔을 때 전체 화면으로 보여 줍니다.
// 목록에서 카드를 누르면 같은 내용이 팝업(/certs)으로 열립니다.
export default function DetailPage() {
  const { search } = useLocation();
  const [params] = useSearchParams();
  const filters = readFilters(search);
  const backTo = "/certs" + buildQuery(filters);   // 고른 조건을 유지한 채 돌아갑니다.
  const cert = findCert(params.get("id"));

  return (
    <>
      <Header />
      <main className="detail-main">
        <Link className="back-link" to={backTo}>← 추천 목록으로</Link>
        {cert ? <DetailBody cert={cert} status={eligibilityStatus(cert, filters)} /> : <NotFound backTo={backTo} />}
      </main>
    </>
  );
}
