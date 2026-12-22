import { show, isExternalUrl, supportText } from "../lib/text.js";

function List({ items }) {
  const arr = Array.isArray(items) ? items : [items];
  return <ul className="detail-list">{arr.map((v, i) => <li key={i}>{show(v)}</li>)}</ul>;
}

// http(s):// 로 시작하는 주소만 링크로 만들고, 아니면 "확인 중" 글자로 둡니다.
function ExtLink({ url }) {
  return isExternalUrl(url) ? <a href={url} target="_blank" rel="noopener noreferrer">바로가기</a> : "확인 중";
}

// v2 · detail (와이어프레임 p.3 기준):
// - 상단 요약 카드(좌측 이미지 자리 / 우측 제목+분야+상태, 발급기관·난이도, 설명)
// - 중단 2열 카드(좌: 응시 자격·공부 순서·시험 방식 / 우: 시험 일정 3행·접수·응시료·연습 링크)
// - 하단 3열 카드(추천 직무·다음 단계·지원 제도) + 고지 문구 + 3분할 출처 푸터
export default function DetailBody({ cert, status, inModal = false }) {
  const Title = inModal ? "h2" : "h1";
  const Sub = inModal ? "h3" : "h2";
  const ok = status === "응시 가능";
  const level = cert.difficulty ? cert.difficulty : "산정 중";

  const pass = cert.passRate || {};
  const yearNote = pass.year ? ` (${pass.year}년 기준)` : " (기준 연도 확인 중)";
  const passText = pass.written === null && pass.practical === null
    ? "확인 중"
    : `필기 ${show(pass.written)} · 실기 ${show(pass.practical)}${yearNote}`;
  const support = cert.support || {};
  const links = cert.links || {};
  const source = cert.source || {};
  const studyItems = Array.isArray(cert.studyOrder) ? cert.studyOrder : [cert.studyOrder];
  const hasScheduleNote = cert.schedule && cert.schedule !== "확인 중";

  return (
    <div className="detail-body">
      <header className="detail-hero-card">
        <div className="detail-image" aria-hidden="true">
          {cert.imageUrl ? <img src={cert.imageUrl} alt="" /> : "이미지 자리"}
        </div>
        <div className="detail-hero-text">
          <div className="detail-title-row">
            <Title id="detail-title" tabIndex={inModal ? undefined : -1}>{cert.name}</Title>
            <span className="tag">{cert.category.join(" · ")}</span>
            <span className={`status ${ok ? "ok" : "check"}`}><span aria-hidden="true">{ok ? "✓ " : "? "}</span>{status}</span>
          </div>
          <p className="meta">{show(cert.issuer)} · 난이도 {level}</p>
          <p className="desc">{show(cert.description)}</p>
          {cert.eligibility === "확인 중" && (
            <p className="note">시작 전에 시험 주관처에서 응시 자격을 확인하세요.</p>
          )}
        </div>
      </header>

      <div className="detail-grid-2">
        <div className="detail-col">
          <section className="detail-card">
            <Sub>응시 자격</Sub>
            <p>{show(cert.eligibility)}</p>
          </section>

          <section className="detail-card">
            <Sub>공부 순서</Sub>
            <ol className="study-steps">
              {studyItems.map((item, i) => (
                <li key={i}>
                  <span className="step-num" aria-hidden="true">{i + 1}</span>
                  <span>{show(item)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="detail-card">
            <Sub>시험 방식</Sub>
            <p>{show(cert.examFormat)}</p>
            <p className="detail-sub-meta">합격률: {passText}</p>
          </section>
        </div>

        <div className="detail-col">
          <section className="detail-card">
            <Sub>시험 일정</Sub>
            {hasScheduleNote && <p className="schedule-note">{cert.schedule}</p>}
            <ul className="schedule-list">
              <li>
                <span className="date-chip">확인 중</span>
                <span className="schedule-name">접수</span>
                <span className="dday-chip">D-확인 중</span>
              </li>
              <li>
                <span className="date-chip">확인 중</span>
                <span className="schedule-name">시험</span>
                <span className="dday-chip">D-확인 중</span>
              </li>
              <li>
                <span className="date-chip">확인 중</span>
                <span className="schedule-name">결과 발표</span>
                <span className="dday-chip">D-확인 중</span>
              </li>
            </ul>
          </section>

          <section className="detail-card">
            <Sub>접수 · 응시료</Sub>
            <p>접수처 <ExtLink url={links.apply} /> · 응시료 {show(cert.fee)}</p>
          </section>

          <section className="detail-card">
            <Sub>연습 링크</Sub>
            <p>기출·연습 문제 링크: <ExtLink url={links.practice} /></p>
          </section>
        </div>
      </div>

      <div className="detail-grid-3">
        <section className="detail-card">
          <Sub>추천 직무</Sub>
          <List items={cert.recommendedJobs} />
        </section>
        <section className="detail-card">
          <Sub>다음 단계</Sub>
          <List items={cert.nextStep} />
        </section>
        <section className="detail-card">
          <Sub>지원 제도</Sub>
          <p>청년 응시료 50% 지원: {supportText(support.youthExamFee50)}</p>
          <p>국민내일배움카드 강의: {supportText(support.naeilCard)}</p>
        </section>
      </div>

      <p className="detail-disclaimer">
        ※ 지원 제도 등의 적용 가능 여부는 본인 상황에 따라 다를 수 있어 별도로 확인해야 합니다.
      </p>

      <footer className="source">
        <span>출처 <ExtLink url={source.url} /></span>
        <span>확인 날짜 {show(source.checkedAt)}</span>
        <span>확인 상태 {show(source.status)}</span>
      </footer>
    </div>
  );
}
