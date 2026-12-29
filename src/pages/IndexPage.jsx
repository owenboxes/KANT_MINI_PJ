import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/common/Header.jsx";
import OptionGroup from "../components/common/OptionGroup.jsx";
import StepFooter from "../components/index/StepFooter.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS, countFilters } from "../lib/filter.js";
import { hasAccountFilters, saveLastFilters } from "../lib/lastFilters.js";
import useUser from "../lib/useUser.js";
import useScrollbarRoom from "../lib/useScrollbarRoom.js";
import "../styles/scene.css";
import "../styles/index.css";
import Zarabom from "../components/character/Zarabom.jsx";
import { INDEX_MOTION } from "../lib/zarabomMotion.js";
import LogoIntro from "../components/index/LogoIntro.jsx";
import Crossfade from "../components/index/Crossfade.jsx";
import ConditionChips from "../components/common/ConditionChips.jsx";
import { prefersCalm } from "../lib/motion.js";

// v2 · index (와이어프레임 p.1 기준):
// - 헤더: 로고 + 로그인 버튼만 배치 (알약 메뉴 없음)
// - 로그인한 사람은 로고가 끝나면 질문 없이 홈으로 가요 (PRD_2차 "첫 화면에서의 이동")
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
const INTRO_MS = { logo: 1900, hello: 2400 }; // 로고 → 인사 → 질문 (영성 님 12/23 요청)
const HELLO = { greeting: "안녕! 나는 자라봄이야", sub: "너한테 맞는 IT 자격증, 같이 찾아 줄게" };
const MAX_FX_MS = 20000; // 연출 단계 최대 대기 (캐릭터 동작이 끝나면 그 전에 넘어감)

export default function IndexPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ identity: "", field: [], edu: "" });
  const { state } = useLocation();
  const [intro, setIntro] = useState(state?.skipIntro ? "done" : "logo");
  const { status } = useUser();
  useScrollbarRoom();
  const statusRef = useRef(status);
  const introShownRef = useRef(intro !== "done");
  const skyRef = useRef(null);
  // 바뀌는 동안에는 전 질문과 새 질문의 제목이 같이 있어서, 새 제목만 골라 포커스를 줍니다.
  const focusHeading = () => skyRef.current?.querySelector(".xfade:not(.is-out) .greeting")?.focus({ preventScroll: true });
  const didMountRef = useRef(false);
  const s = STEPS[step];

  const reduceMotion = useMemo(prefersCalm, []);

  useEffect(() => {
    if (intro === "done") {
      if (introShownRef.current) focusHeading();
      return undefined;
    }
    const timer = setTimeout(() => {
      if (intro === "logo" && statusRef.current === "in") goHome();
      else setIntro(intro === "logo" ? "hello" : "done"); // 로그인 확인이 늦으면(loading) 로그인하지 않은 것으로 봄
    }, INTRO_MS[intro]);
    return () => clearTimeout(timer);
  }, [intro]); // eslint-disable-line react-hooks/exhaustive-deps

  // 첫 화면에서 로그인 버튼으로 로그인하면(out → in) 바로 홈으로. 확인이 늦게 끝난 경우(loading → in)에는 하던 질문을 끊지 않음
  useEffect(() => {
    const before = statusRef.current;
    statusRef.current = status;
    if (before === "out" && status === "in") goHome();
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  function goHome() {
    // 질문 도중에 로그인하면 고른 데까지 이어 씀. 계정에 저장한 조건이 있으면 그 조건을 그대로 둠
    if (countFilters(values) > 0 && !hasAccountFilters()) saveLastFilters(values);
    navigate("/home", { replace: true }); // 뒤로 가기로 첫 화면과 홈을 오가며 튕기지 않게
  }

  // 로고·인사를 누르면 건너뜀. 로고 중에 로그인 확인이 안 끝났으면 로고 시간이 다 될 때까지 기다림
  function skipIntro() {
    if (intro === "logo" && status === "loading") return;
    if (intro === "logo" && status === "in") goHome();
    else setIntro("done");
  }

  function next() {
    if (step >= STEPS.length - 1) {
      saveLastFilters(values); // 조건은 주소에 붙이지 않고 저장해서 넘김
      navigate("/certs", { state: { fromSetup: true } });
    } else setStep(step + 1);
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
    focusHeading();
  }, [step]);

  // 연출 단계(2·5)는 자라봄 동작이 끝나면 넘어가요 (onMotionEnd).
  // 이미지가 안 불러와질 때를 대비해 MAX_FX_MS 뒤에는 그냥 넘어가요.
  const fxDoneRef = useRef(false);
  function onMotionEnd() {
    if (s.type !== "fx" || fxDoneRef.current) return;
    fxDoneRef.current = true;
    next();
  }
  // 애니메이션 스킵: 자라봄 동작을 마지막 장면으로 넘기고 바로 다음 단계로 (고른 조건은 그대로)
  const [motionSkip, setMotionSkip] = useState(0);
  function skipMotion() {
    setMotionSkip((n) => n + 1);
    onMotionEnd();
  }
  useEffect(() => {
    if (s.type !== "fx") return undefined;
    fxDoneRef.current = false;
    const timer = setTimeout(onMotionEnd, reduceMotion ? 400 : MAX_FX_MS);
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


  return (
    <div className="index-shell scene" data-intro={intro}>
      <Crossfade id={intro === "done" ? "intro-done" : "intro"}>
        {intro !== "done" && <LogoIntro stage={intro} onSkip={skipIntro} />}
      </Crossfade>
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
          <div ref={skyRef} className="stage-sky-stack">
          <Crossfade id={intro === "done" ? `step-${s.no}` : "hello"} className="stage-sky">
            <div className="stage-bubble-wrap">
              <div className="stage-bubble">
                <h1 tabIndex={-1} className="greeting">{intro === "done" ? s.greeting : HELLO.greeting}</h1>
                <p className="sub" aria-live="polite">{intro === "done" ? s.sub : HELLO.sub}</p>
              </div>
            </div>
            {s.no === 5 && <div className="picked-chips"><ConditionChips filters={values} /></div>}

            {intro === "done" && s.type !== "fx" && (
              <OptionGroup options={s.options} multi={s.type === "multi"} isSelected={isSelected} onChoose={choose} />
            )}
            {s.type === "multi" && <button type="button" className="btn next-btn" onClick={next}>다음</button>}
          </Crossfade>
          </div>

          <div className="stage-ground">
            <Zarabom poster="wave" play={intro === "logo" ? [] : (INDEX_MOTION[s.no] || {}).play || []} onDone={onMotionEnd} skip={motionSkip} />
            <div className="exclaim" aria-hidden="true">!</div>
            <div className="seed-area" aria-hidden="true">
              <div className="sprout" />
              <div className="seed" />
              <span className="seed-label">씨앗 = 나</span>
            </div>
          </div>
        </section>

        <StepFooter steps={QUESTION_STEPS} current={dotIndex} onPrev={prev} onSkipMotion={s.type === "fx" && !reduceMotion ? skipMotion : null} />
      </main>
    </div>
  );
}
