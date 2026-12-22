import { show, isExternalUrl, supportText } from "../lib/text.js";

function List({ items, ordered }) {
  const arr = Array.isArray(items) ? items : [items];
  const Tag = ordered ? "ol" : "ul";
  return <Tag>{arr.map((v, i) => <li key={i}>{show(v)}</li>)}</Tag>;
}

// http(s):// 로 시작하는 주소만 링크로 만들고, 아니면 "확인 중" 글자로 둡니다.
function ExtLink({ url }) {
  return isExternalUrl(url) ? <a href={url} target="_blank" rel="noopener noreferrer">바로가기</a> : "확인 중";
}

// 상세 내용. 팝업과 상세 페이지가 같은 모양을 씁니다. (PRD의 상세 항목 순서)
// inModal: 팝업 안이면 제목 h2 → 소제목 h3, 상세 화면이면 h1 → h2 (페이지의 h1이 1개만 되도록)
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

  return (
    <div className="detail-body">
      <div className="detail-image" aria-hidden="true">
        {cert.imageUrl ? <img src={cert.imageUrl} alt="" /> : "이미지 자리"}
      </div>
      <header className="detail-head">
        <span className="tag">{cert.category.join(" · ")}</span>{" "}
        <span className={`status ${ok ? "ok" : "check"}`}><span aria-hidden="true">{ok ? "✓ " : "? "}</span>{status}</span>
        <Title id="detail-title" tabIndex={inModal ? undefined : -1}>{cert.name}</Title>
        <p className="meta">발급기관 {show(cert.issuer)} · 난이도 {level}</p>
        <p className="desc">{show(cert.description)}</p>
      </header>

      <fieldset className="summary">
        <legend>핵심 요약</legend>
        <dl>
          <dt>분야</dt><dd>{cert.category.length ? cert.category.join(" · ") : "확인 중"}</dd>
          <dt>시행 기관</dt><dd>{show(cert.issuer)}</dd>
          <dt>난이도</dt><dd>{level}</dd>
          <dt>응시 자격</dt><dd>{show(cert.eligibility)}</dd>
          <dt>응시료</dt><dd>{show(cert.fee)}</dd>
        </dl>
      </fieldset>
      <hr />

      <section className="block">
        <Sub>응시 자격</Sub>
        <p>{show(cert.eligibility)}</p>
        {cert.eligibility === "확인 중" && <p className="note">시작 전에 시험 주관처에서 응시 자격을 확인하세요.</p>}
      </section>
      <hr />
      <section className="block"><Sub>시험 방식</Sub><p>{show(cert.examFormat)}</p></section>
      <hr />
      <section className="block">
        <Sub>합격률</Sub>
        <p>{passText}</p>
        <p className="note">전체 응시자 기준이며, 필기·실기는 별도 집계합니다.</p>
      </section>
      <hr />
      <section className="block"><Sub>공부 순서</Sub><List items={cert.studyOrder} ordered /></section>
      <hr />
      <section className="block"><Sub>취득 절차</Sub><List items={cert.steps} ordered /></section>
      <hr />
      <section className="block"><Sub>시험 일정</Sub><p>{show(cert.schedule)}</p></section>
      <hr />
      <section className="block"><Sub>접수 · 응시료</Sub><p>접수처 <ExtLink url={links.apply} /> · 응시료 {show(cert.fee)}</p></section>
      <hr />
      <section className="block"><Sub>연습 링크</Sub><p><ExtLink url={links.practice} /></p></section>
      <hr />
      <section className="block"><Sub>추천 직무</Sub><List items={cert.recommendedJobs} /></section>
      <hr />
      <section className="block"><Sub>다음 단계</Sub><List items={cert.nextStep} /></section>
      <hr />
      <section className="block">
        <Sub>지원 제도</Sub>
        <p>청년 응시료 50% 지원: {supportText(support.youthExamFee50)} · 국민내일배움카드 강의: {supportText(support.naeilCard)}</p>
        <p className="note">※ 지원 제도 등의 적용 가능 여부는 본인 상황에 따라 다를 수 있어 별도로 확인해야 합니다.</p>
      </section>
      <hr />

      <footer className="source">
        <span>출처 <ExtLink url={source.url} /></span>
        <span>확인일 {show(source.checkedAt)}</span>
        <span>확인 상태 {show(source.status)}</span>
      </footer>
    </div>
  );
}
