import { useEffect } from "react";
import { useLocation, useSearchParams, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import DetailBody from "../components/DetailBody.jsx";
import { NotFound } from "../components/EmptyStates.jsx";
import { findCert } from "../data/certs.js";
import { readFilters, buildQuery, eligibilityStatus } from "../lib/filter.js";
import "../styles/detail.css";

// 상세 화면 (와이어프레임 v2 p.3 기준):
// - 상단은 "← 추천 목록으로" 단일 동선 유지
// - 진입 또는 종목 변경 시 스크롤 맨 위 + 제목(h1) 포커스 이동
export default function DetailPage() {
  const { search } = useLocation();
  const [params] = useSearchParams();
  const id = params.get("id");
  const raw = readFilters(search);
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const backTo = "/certs" + buildQuery(filters);
  const cert = findCert(id);

  useEffect(() => {
    window.scrollTo(0, 0);
    const title = document.getElementById("detail-title");
    if (title) title.focus({ preventScroll: true });
  }, [id]);

  return (
    <>
      <Header />
      <main className="detail-main">
        <Link className="back-link" to={backTo}>
          <span aria-hidden="true">←</span> 추천 목록으로
        </Link>
        {cert ? <DetailBody cert={cert} status={eligibilityStatus(cert, filters)} /> : <NotFound backTo={backTo} />}
      </main>
    </>
  );
}
