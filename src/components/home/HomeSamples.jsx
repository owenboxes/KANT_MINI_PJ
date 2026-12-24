import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import StudyRecord from "./StudyRecord.jsx";
import UpcomingSchedule from "./UpcomingSchedule.jsx";
import { LOGIN_NOTE } from "../common/LoginPrompt.jsx";
import useUser from "../../lib/useUser.js";
import useQuizToday from "../../lib/useQuizToday.js";
import { completeTask, getState, saveTodayTasks, setTaskDone, startToday, today } from "../../lib/userStore.js";
import { dailyTasks } from "../../lib/dailyTasks.js";
import { STUDY_MONTH, TODAY_TASKS } from "../../data/homeSample.js";
import { PER_DAY, isQuizOpen } from "../../lib/quiz.js";
import { examEvents, checkGuide } from "../../lib/upcoming.js";
import { shortName } from "../../lib/stickers.js";
import { findCert } from "../../data/certs.js";
import "../../styles/homeSamples.css";

// 임시(개발할 때만): 오늘 할 일이 이미 "공식 공개문제"로 정해졌어도 연습 문제 버튼을 바로 확인할 수 있게 바꿈. 배포한 사이트에서는 다음 날부터 바뀌어요.
function showQuizTask() {
  const { month, day } = today();
  const tasks = getState().months[month]?.[day] || [];
  if (tasks.some((t) => t.id === "sample")) saveTodayTasks(tasks.map((t) => (t.id === "sample" ? { id: "quiz", text: "오늘의 연습 문제 3개 풀기", done: false } : t)));
}

const doneNames = (tasks) => tasks.filter((t) => t.done).map((t) => t.text);

// 연습 문제 줄: 직접 체크하지 않고, 3문제를 다 풀면 자동으로 체크돼요. 버튼을 누르면 연습 문제 화면으로 갑니다.
// solved: 오늘 푼 문제 수. 모르면 null / certId: 풀 자격증. 없으면 연습 문제 화면이 알아서 고름
// name: 첫 번째 추천이 아닌 자격증의 문제일 때 보여 줄 이름
function QuizTask({ done, solved, certId, name }) {
  const started = !done && solved > 0;
  return (
    <div className="sample-task sample-quiz">
      <span className="sample-check" aria-hidden="true">
        {done ? "✓" : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z" /></svg>}
      </span>
      <span className="sample-quiz-name">
        <span className="sample-text">오늘의 연습 문제 3개</span>
        {started && <b>{solved} / 3</b>}
        {name && <small>{name}</small>}
        {done && <span className="sample-sr">완료</span>}
      </span>
      <Link className={`sample-go${done ? " is-sub" : ""}`} to="/practice" state={{ certId }}>
        {done ? "다시 보기" : started ? "이어 풀기" : "풀러 가기"}
      </Link>
    </div>
  );
}

// 할 일 목록. 예시와 내 기록이 같이 씁니다. quiz: 연습 문제 줄에 넘길 값 { solved, certId, name }
function TaskList({ tasks, onToggle, quiz }) {
  return (
    <>
      <ul className="sample-list">
        {tasks.map((t) => (
          <li key={t.id ?? t.text} className={t.done ? "is-done" : ""}>
            {t.id === "quiz" ? <QuizTask done={t.done} {...quiz} /> : (
              <label className="sample-task">
                <input type="checkbox" checked={t.done} onChange={() => onToggle(t)} />
                <span className="sample-check" aria-hidden="true">{t.done ? "✓" : ""}</span>
                <span className="sample-text">{t.text}</span>
                <small>{t.done ? "완료" : "남음"}</small>
              </label>
            )}
          </li>
        ))}
      </ul>
      <p className="sample-sum">{tasks.length}개 중 {doneNames(tasks).length}개 완료</p>
    </>
  );
}

// ───── 로그인했을 때: 내 기록 ─────
// first: 가장 먼저 준비할 자격증 { id, name }. 이 자격증으로 오늘 할 일을 고릅니다. 없으면 null
// picks: 추천 자격증 id를 순서대로. 이 중 오늘 풀 문제가 있는 첫 자격증으로 연습 문제를 풉니다
function MyCards({ first, picks }) {
  const { months } = useUser();
  const [now, setNow] = useState(() => new Date());
  const [state, setState] = useState("loading"); // "loading" / "ready" / "error"(기록을 읽지 못함)
  const [retry, setRetry] = useState(0);
  const [message, setMessage] = useState("");
  const { month, day } = today(now);
  const certId = first?.id;
  const quizId = picks.find((id) => isQuizOpen(id));
  const { open, solved } = useQuizToday(quizId, `${month}-${day}`);
  const { state: from } = useLocation();
  const taskCard = useRef(null);

  // 화면을 켜 둔 채 날이 바뀌면 새 할 일을 보여 줌
  useEffect(() => {
    const check = () => setNow((old) => (today().day === today(old).day && today().month === today(old).month ? old : new Date()));
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => {
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
  }, []);

  // 이번 달 기록을 읽고, 오늘 할 일이 아직 없으면 새로 만들어 저장
  useEffect(() => {
    let alive = true;
    startToday(certId ? dailyTasks(certId, new Date(), open) : []).then((ok) => {
      if (alive) setState(ok ? "ready" : "error");
      if (ok && alive && import.meta.env.DEV && open) showQuizTask();
    });
    return () => { alive = false; };
  }, [certId, open, month, day, retry]);

  // 연습 문제를 먼저 풀고 홈에 왔거나 체크를 저장하지 못했을 때: 다 푼 것을 확인하고 한 번만 다시 체크
  const quizLeft = months[month]?.[day]?.some((t) => t.id === "quiz" && !t.done) ?? false;
  const checked = useRef(false);
  useEffect(() => {
    if (!quizLeft || solved !== PER_DAY || checked.current) return;
    checked.current = true;
    completeTask("quiz");
  }, [quizLeft, solved]);

  // 연습 문제의 "홈에서 확인하기"로 왔으면 오늘 할 일 카드가 보이게 내려감
  const loaded = Boolean(months[month]);
  useEffect(() => {
    if (loaded && from?.showTasks) taskCard.current?.scrollIntoView({ block: "center" });
  }, [loaded, from]);

  async function toggle(task) {
    setMessage("");
    if (!(await setTaskDone(task.id, !task.done))) setMessage("저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.");
  }

  const days = months[month];
  const tasks = days?.[day] || [];
  const title = `${now.getMonth() + 1}월 공부 기록`;

  if (!days || (state === "error" && tasks.length === 0)) {
    const wait = state !== "error";
    return [title, "오늘 할 일"].map((name) => (
      <article className="soon sample" key={name}>
        <div className="soon-head"><h2>{name}</h2></div>
        <div className="sample-body">
          <div className="sample-empty">
            <p role="status">{wait ? "기록을 불러오는 중이에요" : "기록을 불러오지 못했어요"}</p>
            {!wait && <button type="button" className="sample-more" onClick={() => { setState("loading"); setRetry(retry + 1); }}>다시 시도</button>}
          </div>
        </div>
      </article>
    ));
  }

  // 1일부터 오늘까지 날짜마다 끝낸 할 일
  const names = {};
  const done = Array.from({ length: now.getDate() }, (_, i) => {
    names[i + 1] = doneNames(days[String(i + 1).padStart(2, "0")] || []);
    return names[i + 1].length;
  });

  return (
    <>
      <article className="soon sample">
        <div className="soon-head"><h2>{title}</h2></div>
        <div className="sample-body">
          <StudyRecord record={{ year: now.getFullYear(), month: now.getMonth() + 1, today: now.getDate(), done, names }} />
        </div>
      </article>
      <article className="soon sample" ref={taskCard}>
        <div className="soon-head"><h2>오늘 할 일</h2></div>
        <div className="sample-body">
          {tasks.length > 0 ? <TaskList tasks={tasks} onToggle={toggle} quiz={{ solved, certId: quizId, name: quizId && quizId !== certId ? shortName(findCert(quizId)) : "" }} /> : (
            <div className="sample-empty">
              <p>자격증을 담으면 할 일을 제안해 드려요</p>
              <Link className="btn" to="/certs" state={{ openFilter: true }}>추천 자격증 보기</Link>
            </div>
          )}
          <p className="sample-error" role="status">{message}</p>
        </div>
      </article>
    </>
  );
}

// ───── 로그인하지 않았을 때: 흐린 예시 + 로그인 안내 문구 ─────
// 로그인 버튼은 헤더에 있어서 카드에는 넣지 않아요.
// "예시 보기"를 누르면 두 카드의 예시가 선명해지고, 체크도 눌러 볼 수 있어요. 저장하지 않습니다.
// status가 "loading"(확인 중)일 때도 가려서 예시가 내 기록처럼 보이지 않게 합니다.
function SampleCards({ status, opened, setOpened }) {
  const [tasks, setTasks] = useState(TODAY_TASKS);
  const names = doneNames(tasks);
  // 달력의 마지막 값(오늘)을 지금 체크한 개수로 바꿔서 넘깁니다.
  const record = { ...STUDY_MONTH, done: [...STUDY_MONTH.done.slice(0, -1), names.length], names: { [STUDY_MONTH.today]: names } };
  const toggle = (task) => setTasks(tasks.map((t) => (t.text === task.text ? { ...t, done: !t.done } : t)));
  const locked = !opened;

  const cards = [
    [`${STUDY_MONTH.month}월 공부 기록`, <StudyRecord record={record} />],
    ["오늘 할 일", <TaskList tasks={tasks} onToggle={toggle} />]
  ];
  return cards.map(([title, content]) => (
    <article key={title} className={`soon sample${locked ? " is-locked" : ""}`}>
      <div className="soon-head">
        <h2>{title}</h2>
        {!locked && (
          <span className="sample-tools">
            <span className="soon-badge">예시</span>
            {/* 누른 카드의 버튼이 사라지므로 키보드 초점을 "예시 닫기"로 옮김 */}
            <button type="button" className="sample-more" autoFocus={opened === title} onClick={() => setOpened("")}>예시 닫기</button>
          </span>
        )}
      </div>
      <div className="sample-body">
        <div className="sample-content" inert={locked} aria-hidden={locked || undefined}>{content}</div>
        {/* 예시를 볼 때도 지우지 않고 투명하게만 해서, 안내가 서서히 사라지고 다시 나타나게 함 */}
        {status === "out" && (
          <div className="sample-cover" inert={!locked} aria-hidden={!locked || undefined}>
            <p>로그인 시, 기능이 제공됩니다</p>
            <button type="button" className="sample-more" onClick={() => setOpened(title)}>예시 보기</button>
          </div>
        )}
      </div>
    </article>
  ));
}

// 홈 카드 3장. 이번 달 공부 기록·오늘 할 일은 로그인하면 내 기록, 로그인하지 않으면 흐린 예시입니다.
// 다가오는 일정은 가장 먼저 준비할 자격증(first: { id, name })의 실제 시험 일정이고, 추천 자격증이 없으면 안내만 나옵니다.
export default function HomeSamples({ first, picks }) {
  const { status } = useUser();
  const [opened, setOpened] = useState(""); // "예시 보기"를 누른 카드 제목. 비어 있으면 닫힘
  if (status === "in" && opened) setOpened(""); // 로그아웃했을 때 다시 흐린 화면부터 시작

  return (
    <section className="home-samples" aria-label="공부 기록과 일정">
      {status === "out" && <p className="sample-note">로그인하면 {LOGIN_NOTE}</p>}
      <div className="home-cards">
        {status === "in" ? <MyCards first={first} picks={picks} /> : <SampleCards status={status} opened={opened} setOpened={setOpened} />}
        <UpcomingSchedule events={first ? examEvents(first.id, first.name) : undefined} name={first?.name} guide={first ? checkGuide(first.id) : null} />
      </div>
    </section>
  );
}
