import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS, buildQuery } from "../lib/filter.js";

// index 화면 (수정 후):
// - 3단계(관심 분야) 0개 선택 시 role="alert" 안내 후 진행 차단 (안 1: PRD 기준)
// - 단계 전환 시 스크롤 리셋 + h1 포커스 이동, aria-live는 안내 문구에만 한정
// - "전체 보기 ›"는 4개 분야 쿼리로 연결해 6종 전체가 바로 보이게 함
const STEPS = [
  { no: 1, title: "신분", greeting: "너는 누구야?", sub: "해당하는 걸 하나 골라 줘", type: "single", options: IDENTITIES, key: "identity" },
  { no: 2, title: "연출", greeting: "!", sub: "선택한 신분을 확인하고 있어요. 잠시 후 관심 분야 질문으로 넘어가요.", type: "fx", fx: "dig", ms: 1600 },
  { no: 3, title: "관심 분야", greeting: "관심 분야를 골라 줘", sub: "여러 개를 골라도 돼요", type: "multi", options: FIELDS, key: "field" },
  { no: 4, title: "학력", greeting: "학력은 어떻게 돼?", sub: "하나만 골라 줘", type: "single", options: EDUCATIONS, key: "edu" },
  { no: 5, title: "연출", greeting: "추천 자격증을 찾고 있어요", sub: "고른 조건으로 목록으로 이동해요.", type: "fx", fx: "water", ms: 2200 }
];

function prefersReducedMotion() {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const ALL_CERTS_TO = "/certs" + buildQuery({ identity: "", field: FIELDS, edu: "" });

export default function IndexPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ identity: "", field: [], edu: "" });
  const [error, setError] = useState("");
  const headingRef = useRef(null);
  const s = STEPS[step];

  const reduceMotion = useMemo(prefersReducedMotion, []);

  function next() {
    if (s.type === "multi" && values.field.length === 0) {
      setError("관심 분야를 1개 이상 고르거나 아래 건너뛰기를 눌러 주세요.");
      return;
    }
    setError("");
    if (step >= STEPS.length - 1) navigate("/certs" + buildQuery(values));
    else setStep(step + 1);
  }

  // 단계 전환 시 맨 위로 스크롤하고 새 단계 제목(h1)으로 포커스를 옮깁니다.
  useEffect(() => {
    if (step === 0) return;
    if (window.scrollY > 0) window.scrollTo(0, 0);
    if (headingRef.current) headingRef.current.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (s.type !== "fx") return undefined;
    const timer = setTimeout(next, reduceMotion ? 400 : s.ms);
    return () => clearTimeout(timer);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  function choose(label) {
    setError("");
    if (s.type === "multi") {
      const field = values.field.includes(label) ? values.field.filter((f) => f !== label) : [...values.field, label];
      setValues({ ...values, field });
    } else {
      setValues({ ...values, [s.key]: label });
      setStep(step + 1);
    }
  }

  const isSelected = (label) => (s.type === "multi" ? values.field.includes(label) : values[s.key] === label);

  function dotText(i) {
    const no = i + 1;
    if (i < step) return `✓ ${no}단계`;
    if (i === step) return `● ${no}단계 (현재)`;
    return `○ ${no}단계`;
  }

  return (
    <>
      <Header />
      <main className="index-main">
        <section
          className="stage"
          aria-label="안내 무대"
          data-step={s.no}
          data-fx={s.type === "fx" ? s.fx : "idle"}
          data-identity={values.identity}
          data-fields={values.field.join(",")}
          data-edu={values.edu}
        >
          <div className="sky" />
          <div className="ground" />
          <div className="seed" aria-hidden="true" />
          <div className="sprout" aria-hidden="true" />
          <div className="character" aria-hidden="true">캐릭터</div>
          <div className="exclaim" aria-hidden="true">!</div>
        </section>

        <section className="step-panel">
          <p className="step-pill">{s.no} / {STEPS.length}{s.type === "fx" ? "" : ` · ${s.title}`}</p>
          <h1 ref={headingRef} tabIndex={-1} className="greeting">{s.greeting}</h1>
          <p className="sub" aria-live="polite">{s.sub}</p>

          {s.type !== "fx" && (
            <div className="options">
              {s.options.map((label) => (
                <button key={label} type="button" className={`option ${isSelected(label) ? "on" : ""}`} aria-pressed={isSelected(label)} onClick={() => choose(label)}>
                  {isSelected(label) && <span aria-hidden="true">✓ </span>}
                  {label}
                </button>
              ))}
            </div>
          )}
          {error && <p role="alert">{error}</p>}
          {s.type === "multi" && <button type="button" className="btn next-btn" onClick={next}>다음</button>}

          <div className="step-foot">
            <ol className="dots" aria-label="진행 단계 (총 5단계)">
              {STEPS.map((_, i) => (
                <li key={i} className={i === step ? "on" : ""} aria-current={i === step ? "step" : undefined}>{dotText(i)}</li>
              ))}
            </ol>
            <Link className="link-btn" to="/certs">건너뛰기</Link>
          </div>
        </section>

        <section className="browse" aria-labelledby="browse-title">
          <div className="browse-head">
            <h2 id="browse-title">자격증 둘러보기</h2>
            <Link to={ALL_CERTS_TO}>전체 보기 ›</Link>
          </div>
          <BrowseList />
        </section>
      </main>
    </>
  );
}
