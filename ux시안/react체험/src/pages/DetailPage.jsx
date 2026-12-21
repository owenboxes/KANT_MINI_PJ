import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import DetailBody from "../components/DetailBody.jsx";
import { NotFound } from "../components/EmptyStates.jsx";
import { findCert } from "../data/certs.js";
import { readFilters, buildQuery, countFilters, eligibilityStatus } from "../lib/filter.js";

// 상세 화면: 진입 시 스크롤 맨 위·제목 포커스 + 제자리 필터 초기화·되돌리기(G16-2) + replace 복귀
export default function DetailPage() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [notice, setNotice] = useState("");
  const [prevFilters, setPrevFilters] = useState(null);
  const undoRef = useRef(null);
  const id = params.get("id");
  const raw = readFilters(search);
  const filters = { ...raw, field: [...new Set(raw.field)] };
  const hasFilter = countFilters(filters) > 0;
  const backTo = "/certs" + buildQuery(filters);
  const cert = findCert(id);

  // 상세 진입 또는 종목 변경 시 맨 위로 올리고 제목(h1)으로 포커스를 옮깁니다.
  useEffect(() => {
    window.scrollTo(0, 0);
    setPrevFilters(null);
    setNotice("");
    const title = document.getElementById("detail-title");
    if (title) title.focus({ preventScroll: true });
  }, [id]);

  // 필터 초기화 직후 되돌리기 버튼으로 포커스를 옮겨 BODY 이탈을 막습니다.
  useEffect(() => {
    if (prevFilters && undoRef.current) undoRef.current.focus();
  }, [prevFilters]);

  function resetFilterInPlace() {
    if (!cert || !hasFilter) return;
    setPrevFilters(filters);
    navigate(`/detail?id=${encodeURIComponent(cert.id)}`, { replace: true });
    setNotice("선택한 조건을 초기화했어요.");
  }

  function undoReset() {
    if (!cert || !prevFilters) return;
    navigate(`/detail${buildQuery(prevFilters, { id: cert.id })}`, { replace: true });
    setPrevFilters(null);
    setNotice("초기화한 조건을 되돌렸어요.");
  }

  return (
    <>
      <Header />
      <main className="detail-main">
        <div>
          <Link className="back-link" to={backTo} replace state={{ fromDetail: true }}>
            <span aria-hidden="true">←</span> 추천 목록으로
          </Link>{" "}
          {cert && (
            <button type="button" onClick={resetFilterInPlace} disabled={!hasFilter}>
              필터 초기화
            </button>
          )}
        </div>
        {notice && (
          <p role="status" aria-live="polite">
            {notice}{" "}
            {prevFilters && <button ref={undoRef} type="button" onClick={undoReset}>되돌리기</button>}
          </p>
        )}
        {cert ? <DetailBody cert={cert} status={eligibilityStatus(cert, filters)} /> : <NotFound backTo={backTo} />}
      </main>
    </>
  );
}
