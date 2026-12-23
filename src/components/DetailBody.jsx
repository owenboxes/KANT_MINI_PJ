import { show, isPending, supportText } from "../lib/text.js";

function List({ items, ordered }) {
  const arr = Array.isArray(items) ? items : [items];
  const Tag = ordered ? "ol" : "ul";
  return <Tag>{arr.map((v, i) => <li key={i}>{show(v)}</li>)}</Tag>;
}

function ExtLink({ url }) {
  return isPending(url) ? "확인 중" : <a href={url} target="_blank" rel="noopener noreferrer">바로가기</a>;
}

// 상세 내용. 팝업과 상세 페이지가 같은 모양을 씁니다. (PRD의 상세 항목 순서)
export default function DetailBody({ cert, status }) {
  const pass = cert.passRate || {};
  // 값이 없는 단계(필기만·실기만 있는 시험)는 빼고 보여 줍니다. 리눅스마스터는 1차·2차로 부릅니다.
  const [first, second] = cert.id.startsWith("linux") ? ["1차", "2차"] : ["필기", "실기"];
  const parts = [[first, pass.written], [second, pass.practical]]
    .filter(([, v]) => !isPending(v))
    .map(([label, v]) => `${label} ${typeof v === "number" ? `${v}%` : v}`);
  const passText = parts.length === 0 ? "확인 중" : `${parts.join(" · ")} (${show(pass.year)}년 기준)`;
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
        <span className={`status ${status === "응시 가능" ? "ok" : "check"}`}>{status}</span>
        <h1 id="detail-title">{cert.name}</h1>
        <p className="meta">발급기관 {show(cert.issuer)} · 난이도 {cert.difficulty ? cert.difficulty : "산정 중"}</p>
        <p className="desc">{show(cert.description)}</p>
      </header>

      <section className="block">
        <h2>응시 자격</h2>
        <p>{show(cert.eligibility)}</p>
        {cert.eligibility === "확인 중" && <p className="note">시작 전에 시험 주관처에서 응시 자격을 확인하세요.</p>}
      </section>
      <section className="block"><h2>시험 방식</h2><p>{show(cert.examFormat)}</p></section>
      <section className="block"><h2>합격률</h2><p>{passText}</p></section>
      <section className="block"><h2>공부 순서</h2><List items={cert.studyOrder} ordered /></section>
      <section className="block"><h2>취득 절차</h2><List items={cert.steps} ordered /></section>
      <section className="block"><h2>시험 일정</h2><p>{show(cert.schedule)}</p></section>
      <section className="block"><h2>접수 · 응시료</h2><p>접수처 <ExtLink url={links.apply} /> · 응시료 {show(cert.fee)}</p></section>
      <section className="block"><h2>연습 링크</h2><p><ExtLink url={links.practice} /></p></section>
      <section className="block"><h2>추천 직무</h2><List items={cert.recommendedJobs} /></section>
      <section className="block"><h2>다음 단계</h2><List items={cert.nextStep} /></section>
      <section className="block">
        <h2>지원 제도</h2>
        <p>청년 응시료 50% 지원: {supportText(support.youthExamFee50)} · 국민내일배움카드 강의: {supportText(support.naeilCard)}</p>
        <p className="note">※ 지원 제도 등의 적용 가능 여부는 본인 상황에 따라 다를 수 있어 별도로 확인해야 합니다.</p>
      </section>

      <footer className="source">
        <span>출처 <ExtLink url={source.url} /></span>
        <span>확인일 {show(source.checkedAt)}</span>
        <span>확인 상태 {show(source.status)}</span>
      </footer>
    </div>
  );
}
