import { show, isExternalUrl, supportText, splitNote, passRateText, eligibilityConditions, certReview } from "../../lib/text.js";
import CertBadges from "./CertBadges.jsx";
import StudyBand from "./StudyBand.jsx";
import { certImage } from "../../lib/certImages.js";

function List({ items }) {
  const arr = Array.isArray(items) ? items : [items];
  return <ul className="detail-list">{arr.map((v, i) => <li key={i}>{show(v)}</li>)}</ul>;
}

// http(s):// 로 시작하는 주소만 링크로 만들고, 아니면 "확인 중" 글자로 둡니다.
function ExtLink({ url }) {
  return isExternalUrl(url) ? <a href={url} target="_blank" rel="noopener noreferrer">바로가기</a> : "확인 중";
}

// 큰 알약 링크 버튼. 주소가 없으면 누를 수 없는 "확인 중" 표시로 둡니다.
function GoLink({ url, children }) {
  if (!isExternalUrl(url)) return <span className="go-link is-pending">{children} · 확인 중</span>;
  return <a className="go-link" href={url} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

// 가장 궁금한 정보 카드: 값은 크게, 괄호 안 설명은 작게
function KeyCard({ Sub, title, value }) {
  const { main, note } = splitNote(value);
  return (
    <section className="detail-key">
      <Sub>{title}</Sub>
      <p><strong>{main}</strong>{note && <span>{note}</span>}</p>
    </section>
  );
}

// 응시 조건이 여러 개인 자격증: 조건을 하나씩 풀어서 보여 줍니다.
function EligibilityBox({ Sub, items, note, status, applyUrl }) {
  return (
    <section className="detail-eligibility">
      <Sub>응시 자격 자세히</Sub>
      <p>아래 조건 중 <b>하나</b>에 해당하면 볼 수 있어요.</p>
      <ul>{items.map((v) => <li key={v}>{v.replace("+", " + ")}</li>)}</ul>
      <p className="eligibility-guide">
        {status === "응시 가능"
          ? "고른 조건으로는 응시할 수 있어요. "
          : "지금 고른 조건만으로는 알 수 없어요. 내가 해당하는지 확인해 주세요. "}
        {note && `${note}이에요. `}
        이 밖의 조건은 {isExternalUrl(applyUrl) ? <a href={applyUrl} target="_blank" rel="noopener noreferrer">접수처</a> : "접수처"}에서 확인해 주세요.
      </p>
    </section>
  );
}

// 상세 (12/23 영성 확정 배치):
// 요약 → 응시 자격·시험 일정·응시료 → (조건이 여러 개면 응시 자격 자세히) → 접수처·연습 문제 → 시험 방식 → 공부 순서(화살표 띠)
// → 응시자 후기 → 추천 직무·다음 단계·지원 제도 → 고지·출처
export default function DetailBody({ cert, status, inModal = false }) {
  const Title = inModal ? "h2" : "h1";
  const Sub = inModal ? "h3" : "h2";
  const level = cert.difficulty ? cert.difficulty : "산정 중";

  const support = cert.support || {};
  const links = cert.links || {};
  const source = cert.source || {};
  const conditions = eligibilityConditions(cert.eligibility);
  const review = certReview(cert);

  return (
    <div className="detail-body">
      <header className="detail-hero-card">
        <div className="detail-image" aria-hidden="true">
          {certImage(cert) ? <img src={certImage(cert)} width="256" height="256" alt="" /> : "이미지 자리"}
        </div>
        <div className="detail-hero-text">
          <div className="detail-title-row">
            <Title id="detail-title" tabIndex={inModal ? undefined : -1}>{cert.name}</Title>
            <CertBadges category={cert.category} status={status} />
          </div>
          <p className="meta">{show(cert.issuer)} · 난이도 {level}</p>
          <p className="desc">{show(cert.description)}</p>
          {cert.eligibility === "확인 중" && (
            <p className="note">시작 전에 시험 주관처에서 응시 자격을 확인하세요.</p>
          )}
        </div>
      </header>

      <div className="detail-keys">
        <KeyCard Sub={Sub} title="응시 자격" value={conditions.items.length > 0 ? "조건 있음 (아래에서 확인해 주세요)" : cert.eligibility} />
        <KeyCard Sub={Sub} title="시험 일정" value={cert.schedule} />
        <KeyCard Sub={Sub} title="응시료" value={cert.fee} />
      </div>

      {conditions.items.length > 0 && (
        <EligibilityBox Sub={Sub} items={conditions.items} note={conditions.note} status={status} applyUrl={links.apply} />
      )}

      <div className="detail-links">
        <GoLink url={links.apply}>원서 접수처</GoLink>
        {/* 공식 사이트 링크가 있을 때만 보여 주기 */}
        {isExternalUrl(links.practice) && <GoLink url={links.practice}>기출·연습 문제</GoLink>}
      </div>

      <section className="detail-card">
        <Sub>시험 방식</Sub>
        <p>{show(cert.examFormat)}</p>
        <p className="detail-sub-meta">합격률: {passRateText(cert.passRate)}</p>
      </section>

      <section className="detail-card">
        <Sub>공부 순서</Sub>
        <StudyBand items={cert.studyOrder} />
      </section>

      {review.text && (
        <section className="detail-card">
          <Sub>응시자 후기</Sub>
          <div className="card-reviewer">
            {review.isSample && <span className="card-sample">예시 후기</span>}
            {review.reviewer}
          </div>
          <p>{review.text}</p>
        </section>
      )}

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
