import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BrowseList from "../components/BrowseList.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS, buildQuery } from "../lib/filter.js";
import "../styles/index.css";

// index 화면: 한 화면에서 5단계가 바뀝니다.
// 1 신분 → 2 연출(느낌표·땅 파기) → 3 관심 분야(여러 개) → 4 학력 → 5 연출(물 주기·새싹) → /certs 로 이동
// 건너뛰기: 값 없이 /certs 로 이동 (certs에서 "필터 없음" 안내가 보임)
const STEPS = [
  { no: 1, title: "신분", greeting: "너는 누구야?", sub: "해당하는 걸 하나 골라 줘", type: "single", options: IDENTITIES, key: "identity" },
  { no: 2, title: "연출", greeting: "!", sub: "", type: "fx", fx: "dig", ms: 1600 },
  { no: 3, title: "관심 분야", greeting: "관심 분야를 골라 줘", sub: "여러 개를 골라도 돼요", type: "multi", options: FIELDS, key: "field" },
  { no: 4, title: "학력", greeting: "학력은 어떻게 돼?", sub: "하나만 골라 줘", type: "single", options: EDUCATIONS, key: "edu" },
  { no: 5, title: "연출", greeting: "", sub: "", type: "fx", fx: "water", ms: 2200 }
];

export default function IndexPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ identity: "", field: [], edu: "" });
  const s = STEPS[step];

  // 움직임 줄이기 설정이면 연출 시간을 짧게 합니다. (모션 자체는 CSS에서 끔)
  const reduceMotion = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  function next() {
    if (step >= STEPS.length - 1) navigate("/certs" + buildQuery(values));
    else setStep(step + 1);
  }

  // 연출 단계: 선택지 없이 잠시 보여 준 뒤 자동으로 넘어갑니다.
  useEffect(() => {
    if (s.type !== "fx") return undefined;
    const timer = setTimeout(next, reduceMotion ? 400 : s.ms);
    return () => clearTimeout(timer);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  function choose(label) {
    if (s.type === "multi") {
      const field = values.field.includes(label) ? values.field.filter((f) => f !== label) : [...values.field, label];
      setValues({ ...values, field });
    } else {
      setValues({ ...values, [s.key]: label });
      setStep(step + 1);   // 하나만 고르는 단계는 누르면 바로 넘어갑니다.
    }
  }

  const isSelected = (label) => (s.type === "multi" ? values.field.includes(label) : values[s.key] === label);

  return (
    <>
      <Header />
      <main className="index-main">
        {/* 무대: 단계가 바뀌어도 유지됩니다. data-* 값으로 연출(모션)을 바꿉니다.
            입력값에 따른 모션 예) .stage[data-fields*="데이터"] .seed { ... } (제안) */}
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

        <section className="step-panel" aria-live="polite">
          <p className="step-pill">{s.no} / {STEPS.length}{s.type === "fx" ? "" : ` · ${s.title}`}</p>
          <h1 className="greeting">{s.greeting}</h1>
          <p className="sub">{s.sub}</p>

          {/* 선택지: 2×2 카드, 홀수는 아래줄 가운데 */}
          {s.type !== "fx" && (
            <div className="options">
              {s.options.map((label) => (
                <button key={label} type="button" className={`option ${isSelected(label) ? "on" : ""}`} aria-pressed={isSelected(label)} onClick={() => choose(label)}>
                  {label}
                </button>
              ))}
            </div>
          )}
          {/* "다음" 버튼은 여러 개를 고르는 3단계에만 둡니다. */}
          {s.type === "multi" && <button type="button" className="btn next-btn" onClick={next}>다음</button>}

          <div className="step-foot">
            <ol className="dots" aria-label="진행 단계">
              {STEPS.map((_, i) => <li key={i} className={i === step ? "on" : ""} aria-current={i === step ? "step" : undefined} />)}
            </ol>
            <button type="button" className="skip-btn" onClick={() => navigate("/certs")}>건너뛰기</button>
          </div>
        </section>

        <section className="browse" aria-labelledby="browse-title">
          <div className="browse-head">
            <h2 id="browse-title">자격증 둘러보기</h2>
            <Link to="/certs">전체 보기 ›</Link>
          </div>
          <BrowseList />
        </section>
      </main>
    </>
  );
}
