import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS, buildQuery } from "../lib/filter.js";
import "../styles/index.css";

// v2 · index (와이어프레임 p.1 기준):
// - 헤더: 로고 + "로그인 · 준비 중"만 배치 (알약 메뉴 없음)
// - 상단(하늘): 2×2 선택 카드(홀수는 아래줄 가운데) + 다중 선택 시 "다음" 버튼
// - 하단(땅): 캐릭터 + 말풍선(단계별 질문) + 씨앗("씨앗 = 나")
// - 하단 바: 진행 점 가운데(질문 3단계 고정), 건너뛰기 오른쪽
const STEPS = [
  { no: 1, dot: 0, title: "신분", greeting: "너는 누구야?", sub: "해당하는 걸 하나 골라 줘", type: "single", options: IDENTITIES, key: "identity" },
  { no: 2, dot: 0, title: "연출", greeting: "!", sub: "선택한 신분을 확인하고 있어요. 잠시 후 관심 분야 질문으로 넘어가요.", type: "fx", fx: "dig", ms: 1600 },
  { no: 3, dot: 1, title: "관심 분야", greeting: "관심 분야를 골라 줘", sub: "여러 개를 골라도 돼요", type: "multi", options: FIELDS, key: "field" },
  { no: 4, dot: 2, title: "학력", greeting: "학력은 어떻게 돼?", sub: "하나만 골라 줘", type: "single", options: EDUCATIONS, key: "edu" },
  { no: 5, dot: 2, title: "연출", greeting: "추천 자격증을 찾고 있어요", sub: "고른 조건으로 목록으로 이동해요.", type: "fx", fx: "water", ms: 2200 }
];
const QUESTION_STEPS = ["신분", "관심 분야", "학력"];

function prefersReducedMotion() {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function IndexPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ identity: "", field: [], edu: "" });
  const headingRef = useRef(null);
  const didMountRef = useRef(false);
  const s = STEPS[step];

  const reduceMotion = useMemo(prefersReducedMotion, []);

  function next() {
    if (step >= STEPS.length - 1) navigate("/certs" + buildQuery(values));
    else setStep(step + 1);
  }

  function prev() {
    let target = step - 1;
    while (target >= 0 && STEPS[target].type === "fx") target -= 1;
    if (target >= 0) setStep(target);
  }

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (window.scrollY > 0) window.scrollTo(0, 0);
    if (headingRef.current) headingRef.current.focus({ preventScroll: true });
  }, [step]);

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
      setStep(step + 1);
    }
  }

  const isSelected = (label) => (s.type === "multi" ? values.field.includes(label) : values[s.key] === label);
  const dotIndex = s.dot;

  function dotLabel(i) {
    const title = QUESTION_STEPS[i];
    if (i < dotIndex) return `${i + 1}단계 ${title} 완료`;
    if (i === dotIndex) return `${i + 1}단계 ${title} 현재`;
    return `${i + 1}단계 ${title}`;
  }

  return (
    <div className="index-shell">
      <Header minimal />
      <main className="index-main">
        <section
          className="stage"
          aria-label="조건 선택 무대"
          data-step={s.no}
          data-fx={s.type === "fx" ? s.fx : "idle"}
          data-identity={values.identity}
          data-fields={values.field.join(",")}
          data-edu={values.edu}
        >
          <div className="stage-sky">
            <div className="stage-bubble-wrap">
              <div key={s.no} className="stage-bubble">
                <h1 ref={headingRef} tabIndex={-1} className="greeting">{s.greeting}</h1>
                <p className="sub" aria-live="polite">{s.sub}</p>
              </div>
            </div>

            {s.type !== "fx" && (
              <div className="options">
                {s.options.map((label) => {
                  const selected = isSelected(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      className={`option ${selected ? "on" : ""}${s.type === "multi" ? " is-multi" : ""}`}
                      aria-pressed={selected}
                      onClick={() => choose(label)}
                    >
                      {s.type === "multi" && <span className="opt-box" aria-hidden="true">{selected ? "✓" : ""}</span>}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            )}
            {s.type === "multi" && <button type="button" className="btn next-btn" onClick={next}>다음</button>}
          </div>

          <div className="stage-ground">
            <div className="character" aria-hidden="true">캐릭터</div>
            <div className="exclaim" aria-hidden="true">!</div>
            <div className="seed-area" aria-hidden="true">
              <div className="sprout" />
              <div className="seed" />
              <span className="seed-label">씨앗 = 나</span>
            </div>
          </div>
        </section>

        <footer className="step-foot">
          {dotIndex > 0 && (
            <button type="button" className="back-step-btn link-btn" onClick={prev}>
              <span aria-hidden="true">← </span>뒤로가기
            </button>
          )}
          <ol className="dots" aria-label="진행 단계 (총 3단계)">
            {QUESTION_STEPS.map((_, i) => (
              <li
                key={i}
                className={i === dotIndex ? "on" : ""}
                aria-label={dotLabel(i)}
                title={dotLabel(i)}
                aria-current={i === dotIndex ? "step" : undefined}
              />
            ))}
          </ol>
          <Link className="skip-btn link-btn" to="/certs">건너뛰기</Link>
        </footer>
      </main>
    </div>
  );
}
