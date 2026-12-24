import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams, Link } from "react-router-dom";
import Header from "../components/common/Header.jsx";
import DetailBody from "../components/common/DetailBody.jsx";
import { NotFound } from "../components/common/EmptyStates.jsx";
import { findCert } from "../data/certs.js";
import { countFilters, eligibilityStatus, readFilters } from "../lib/filter.js";
import { currentFilters, saveLastFilters } from "../lib/lastFilters.js";
import useUser from "../lib/useUser.js";
import "../styles/detail.css";

// 상세 화면 (와이어프레임 v2 p.3 기준):
// - 상단은 "← 추천 목록으로" 단일 동선 유지
// - 진입 또는 종목 변경 시 스크롤 맨 위 + 제목(h1) 포커스 이동
export default function DetailPage() {
  const { search } = useLocation();
  const [params] = useSearchParams();
  const id = params.get("id");
  const filters = currentFilters(search);
  const { ownedCerts } = useUser(); // 취득한 자격증 id (로그인하지 않았으면 빈 목록)
  const backTo = "/certs";
  const cert = findCert(id);
  const navigate = useNavigate();

  // 예전 링크처럼 주소에 조건이 붙어 있으면 저장하고, 주소에는 자격증 id만 남깁니다.
  useEffect(() => {
    if (countFilters(readFilters(search)) === 0) return;
    saveLastFilters(filters);
    navigate(`/detail?id=${encodeURIComponent(id || "")}`, { replace: true });
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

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
        {cert ? <DetailBody cert={cert} status={eligibilityStatus(cert, filters, ownedCerts)} /> : <NotFound backTo={backTo} />}
      </main>
    </>
  );
}
