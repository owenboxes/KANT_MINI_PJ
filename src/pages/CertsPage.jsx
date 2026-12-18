import { useRef, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import FilterBar from "../components/FilterBar.jsx";
import CertCard from "../components/CertCard.jsx";
import DetailDialog from "../components/DetailDialog.jsx";
import { FilterNone, NoResult } from "../components/EmptyStates.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { readFilters, buildQuery, countFilters, filterCerts, eligibilityStatus } from "../lib/filter.js";
import "../styles/certs.css";
import "../styles/detail.css";

// certs 화면: 주소의 조건을 읽어 목록을 걸러 보여 줍니다. (조건의 기준은 항상 주소)
//  - 조건이 1개도 없으면 카드 대신 "필터 없음" 안내
//  - 조건이 있는데 결과가 없으면 "결과 없음" 안내
//  - 조건을 바꾸면 새로고침 없이 목록·결과 수·주소가 함께 바뀝니다. (상세에 갔다 와도 유지)
export default function CertsPage() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const filters = readFilters(search);
  const n = countFilters(filters);

  const [barOpen, setBarOpen] = useState(n === 0);
  const [openId, setOpenId] = useState(null);
  const selectRef = useRef(null);

  // 조건이 0개가 되면 조건 바를 펼쳐 둡니다.
  useEffect(() => { if (n === 0) setBarOpen(true); }, [n]);

  function changeFilters(next) {
    navigate("/certs" + buildQuery(next), { replace: true });
  }
  function openBar() {
    setBarOpen(true);
    setTimeout(() => selectRef.current && selectRef.current.focus(), 0);
  }

  const list = n > 0 ? filterCerts(CERTS, filters) : [];
  const openCert = openId ? findCert(openId) : null;

  return (
    <>
      <Header />
      <main className="certs-main">
        <div className="certs-top">
          <h1>추천 자격증</h1>
          <button type="button" className="my-filter-btn" aria-expanded={barOpen} onClick={() => setBarOpen(!barOpen)}>
            내 조건 {n} ▾
          </button>
        </div>

        {barOpen && (
          <FilterBar
            filters={filters}
            onChange={changeFilters}
            onApply={() => n > 0 && setBarOpen(false)}
            selectRef={selectRef}
          />
        )}

        {n === 0 && <FilterNone onPick={openBar} />}
        {n > 0 && <p className="result-count" aria-live="polite">결과 {list.length}개</p>}
        {n > 0 && list.length === 0 && <NoResult onChange={openBar} />}
        {list.length > 0 && (
          <div className="card-grid">
            {list.map((item) => <CertCard key={item.cert.id} item={item} filters={filters} onOpen={setOpenId} />)}
          </div>
        )}
      </main>

      {/* 상세 팝업: 카드를 누르면 열립니다. 주소로 바로 들어오면 /detail 이 전체 화면으로 보여 줍니다. */}
      <DetailDialog
        cert={openCert}
        status={openCert ? eligibilityStatus(openCert, filters) : ""}
        onClose={() => setOpenId(null)}
      />
    </>
  );
}
