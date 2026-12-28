import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../components/common/Header.jsx";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import CertPicker from "../components/practice/CertPicker.jsx";
import DayPicker from "../components/practice/DayPicker.jsx";
import QuizCard from "../components/practice/QuizCard.jsx";
import PracticeSide from "../components/practice/PracticeSide.jsx";
import QuizDone from "../components/practice/QuizDone.jsx";
import { loadQuiz } from "../data/quiz/index.js";
import { countFilters } from "../lib/filter.js";
import { readLastFilters } from "../lib/lastFilters.js";
import { currentPicks } from "../lib/myCerts.js";
import { ddayText, isQuizOpen, practiceCerts, questionsOf, todayQuizzes } from "../lib/quiz.js";
import { isTodaysAnswer, markSolved, shownAnswer, unmarkSolved } from "../lib/solvedToday.js";
import useMyCerts from "../lib/useMyCerts.js";
import useUser from "../lib/useUser.js";
import { completeTask, loadAnswers, saveAnswer } from "../lib/userStore.js";
import zarabom from "../assets/zarabom-wave.webp";
import "../styles/practice.css";

// 연습 문제 (2차, 담당: 나래)
// - 시험이 30일 안으로 남은 자격증만 나와요. D-30에 1일차가 열리고, 하루에 3문제씩 늘어 D-1에 90문제가 모두 열려요.
// - 로그인 전: 1일차 맛보기 3문제만. 고른 답은 저장하지 않아요.
// - 로그인 후: 오늘까지 열린 날을 모두 풀 수 있고, 고른 답을 저장해요. (저장은 userStore.js)
export default function PracticePage() {
  const { status, answers, ownedCerts } = useUser();
  const { my } = useMyCerts();
  const [filters] = useState(readLastFilters);
  const { state: from } = useLocation(); // 홈의 "풀러 가기"로 오면 그 자격증 문제부터 보여 줌
  const [pickedCert, setPickedCert] = useState(from?.certId ?? null);
  const signedIn = status === "in";

  const picks = currentPicks(filters, my, ownedCerts);
  const mine = countFilters(filters) > 0 ? picks : my.added;
  const quizzes = todayQuizzes(picks); // 홈의 "오늘 할 일"이 세는 자격증
  const list = practiceCerts(mine);
  // 처음에는 풀 문제가 있는 자격증을 먼저 보여 줌
  const now = list.find((item) => item.cert.id === pickedCert) || list.find((item) => isQuizOpen(item.cert.id)) || list[0];

  return (
    <>
      <Header />
      <main className="practice-main">
        {status === "loading" && <section className="practice-panel"><h1>연습 문제</h1><p role="status">문제를 준비하고 있어요…</p></section>}
        {status !== "loading" && !now && <NoExam />}
        {status !== "loading" && now && (
          // key: 자격증이나 로그인 상태가 바뀌면 처음부터 다시 시작
          <Quiz key={`${now.cert.id}-${status}`} item={now} list={list} signedIn={signedIn} saved={answers[now.cert.id]} onPickCert={setPickedCert}
            countsToday={quizzes.length === 0 || quizzes.some((q) => q.id === now.cert.id)} />
        )}
        {status === "out" && !now && <PracticeLogin />}
        {now && <Notice cert={now.cert} />}
      </main>
    </>
  );
}

function PracticeLogin() {
  return <LoginPrompt text={<><strong>내일도 새 문제를 풀고 싶다면?</strong><span>로그인하면 매일 3문제씩, 30일 동안 90문제를 풀 수 있어요.</span></>} />;
}

// 넓은 화면: 왼쪽 문제, 오른쪽 PracticeSide(로그인 전에는 로그인 안내). 좁은 화면: 문제 아래에 로그인 안내
// countsToday: 다 풀면 홈의 "오늘 할 일"에 체크할지. 추천에 없는 자격증은 세지 않음
function Quiz({ item, list, signedIn, saved, onPickCert, countsToday }) {
  const { cert, exam } = item;
  const open = signedIn ? item.open : 1;
  const [pickedDay, setPickedDay] = useState(null);
  const [index, setIndex] = useState(0);
  const [panel, setPanel] = useState(""); // 열려 있는 고르기 상자: "" / "days" / "certs"
  const [questions, setQuestions] = useState(null); // null = 불러오는 중
  const [failed, setFailed] = useState(false);
  const [local, setLocal] = useState({}); // 저장하지 않는 답: 로그인 전
  const [retry, setRetry] = useState({}); // "다시 풀기"를 누른 문제
  const [message, setMessage] = useState("");
  const [reviewing, setReviewing] = useState(false); // 다 푼 뒤 문제를 다시 보는 중
  const day = Math.min(pickedDay ?? open, open);

  useEffect(() => {
    let alive = true;
    async function load() {
      // 저장한 답을 못 읽어도 문제는 풀 수 있게 함
      const [quiz] = await Promise.all([loadQuiz(cert.id), signedIn && loadAnswers(cert.id)]);
      if (alive) setQuestions(quiz.questions);
    }
    load().catch((error) => {
      console.error("연습 문제를 불러오지 못했어요.", error);
      if (alive) setFailed(true);
    });
    return () => { alive = false; };
  }, [cert.id, signedIn]);

  const today = questions ? questionsOf(questions, day) : [];
  const question = today[Math.min(index, today.length - 1)];
  // 오늘 차례인 문제는 오늘 고른 답만 보여 줌 (시험 기간·다음 회차에는 예전 답이 남아 있어서 새로 풀게 함)
  const answerOf = (q) => (retry[q.id] ? undefined : local[q.id] ?? shownAnswer(cert.id, q, open, saved));

  const results = today.map((q) => (answerOf(q) === undefined ? undefined : answerOf(q) === q.answer));
  // 오늘 문제를 다 풀었으면 결과 화면. 마지막 문제를 막 풀었을 때는 해설을 먼저 보고 "결과 보기"를 누름
  const finished = signedIn && day === open && results.length > 0 && !results.includes(undefined);

  async function onPick(choice) {
    setMessage("");
    setReviewing(true);
    setRetry((r) => ({ ...r, [question.id]: false }));
    if (!signedIn) {
      setLocal((l) => ({ ...l, [question.id]: choice }));
      return;
    }
    const isLast = day === open && today.every((q) => q.id === question.id || answerOf(q) !== undefined);
    const wasToday = isTodaysAnswer(cert.id, question.id);
    markSolved(question.id);
    if (!(await saveAnswer(cert.id, question.id, choice))) {
      if (!wasToday) unmarkSolved(question.id);
      setMessage("답을 저장하지 못했어요. 인터넷 연결을 확인하고 다시 골라 주세요.");
      return;
    }
    if (isLast && countsToday) completeTask("quiz"); // 오늘 3문제를 다 풀면 홈의 "오늘 할 일"에 체크
  }
  function pickDay(d) {
    setPickedDay(d);
    setIndex(0);
    setReviewing(false);
    setPanel("");
    setMessage("");
  }
  const toggle = (name) => setPanel(panel === name ? "" : name);

  return (
    <div className="practice-layout">
      <section className="practice-panel">
        <div className="practice-head">
          <div className="practice-title">
            <h1>{!signedIn ? "맛보기 3문제" : day === open ? "오늘의 3문제" : `${day}일차 다시 보기`}</h1>
            <span className="practice-day-badge">{signedIn ? `${open}일차 / 30일차` : "1일차"}</span>
          </div>
          <div className="practice-info">
            <p><strong>{cert.name}</strong>{signedIn && <> <strong>{ddayText(exam)}</strong></>}</p>
            {signedIn && (
              <>
                <button type="button" className="practice-toggle" aria-expanded={panel === "days"} aria-controls="practice-days" onClick={() => toggle("days")}>
                  <Icon><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon>지난 문제
                </button>
                <button type="button" className="practice-toggle" aria-expanded={panel === "certs"} aria-controls="practice-certs" onClick={() => toggle("certs")}>
                  <Icon><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" /></Icon>자격증 바꾸기
                </button>
              </>
            )}
          </div>
        </div>
        <img className="practice-zarabom" src={zarabom} alt="" />

        {panel === "days" && <DayPicker open={open} day={day} onPick={pickDay} />}
        {panel === "certs" && <CertPicker list={list} certId={cert.id} onPick={(id) => (id === cert.id ? setPanel("") : onPickCert(id))} />}

        {finished && !reviewing ? (
          <QuizDone results={results} onReview={(i) => { setIndex(i); setReviewing(true); }} />
        ) : question ? (
          <QuizCard question={question} day={day} index={today.indexOf(question)} picked={answerOf(question)}
            results={results} onFinish={finished ? () => setReviewing(false) : null}
            onPick={onPick} onRetry={() => setRetry((r) => ({ ...r, [question.id]: true }))} onMove={(i) => { setIndex(i); setMessage(""); }} />
        ) : (
          <div className="practice-talk">
            <div className="practice-bubble" role="status">
              <h2>{failed ? "문제를 불러오지 못했어요" : questions ? "연습 문제를 준비하고 있어요" : "문제를 불러오고 있어요…"}</h2>
              {(failed || questions) && <p>{failed ? "인터넷 연결을 확인하고 새로고침해 주세요." : "조금만 기다려 주세요. 문제를 확인하는 대로 보여 드릴게요."}</p>}
            </div>
          </div>
        )}
        <p className="practice-message" role="alert">{message}</p>
      </section>
      {signedIn
        ? <PracticeSide item={item} list={list} day={day} questions={questions} answers={saved} onPickDay={pickDay} onPickCert={onPickCert} />
        : <PracticeLogin />}
    </div>
  );
}

function Icon({ children }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  );
}

function NoExam() {
  return (
    <section className="practice-panel">
      <h1>연습 문제</h1>
      <p>지금은 시험이 30일 안으로 남은 자격증이 없어요. 시험 30일 전부터 하루 3문제씩 열려요.</p>
      <Link className="btn" to="/certs">추천 자격증 보기</Link>
    </section>
  );
}

function Notice({ cert }) {
  return (
    <p className="practice-notice">
      {cert.links?.apply && <>실제 시험 정보는 <a href={cert.links.apply} target="_blank" rel="noopener noreferrer">공식 사이트<span className="practice-sr"> (새 창)</span></a>에서 볼 수 있어요. </>}
      여기 문제는 따자go에서 직접 만든 연습 문제예요. 실제 시험과 다를 수 있어요.
    </p>
  );
}
