import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import StudyRecord from "./StudyRecord.jsx";
import TaskList, { doneNames } from "./TaskList.jsx";
import { findCert } from "../../data/certs.js";
import { dailyTasks } from "../../lib/dailyTasks.js";
import { two } from "../../lib/date.js";
import { PER_DAY, ddayText, todayQuizzes } from "../../lib/quiz.js";
import { shortName } from "../../lib/stickers.js";
import useQuizToday from "../../lib/useQuizToday.js";
import useUser from "../../lib/useUser.js";
import { completeTask, setTaskDone, startToday, today } from "../../lib/userStore.js";

function Card({ title, cardRef, children }) {
  return (
    <article className="soon sample" ref={cardRef}>
      <div className="soon-head"><h2>{title}</h2></div>
      <div className="sample-body">{children}</div>
    </article>
  );
}

// 로그인했을 때의 공부 기록·오늘 할 일 카드 (내 기록). 담당: 영성
// first: 가장 먼저 준비할 자격증 { id, name }. 이 자격증으로 오늘 할 일을 고릅니다. 없으면 null
// picks: 추천 자격증 id를 순서대로. 이 중 오늘 풀 문제가 있는 것을 시험이 가까운 순서로 연습 문제 줄에 보여 줍니다
export default function MyCards({ first, picks }) {
  const { months } = useUser();
  const [now, setNow] = useState(() => new Date());
  const [state, setState] = useState("loading"); // "loading" / "ready" / "error"(기록을 읽지 못함)
  const [retry, setRetry] = useState(0);
  const [message, setMessage] = useState("");
  const { month, day } = today(now);
  const certId = first?.id;
  const quizzes = todayQuizzes(picks, now);
  const solvedOf = useQuizToday(quizzes.map((q) => q.id), `${month}-${day}`);
  const open = quizzes.length > 0;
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
    });
    return () => { alive = false; };
  }, [certId, open, month, day, retry]);

  // 추천 자격증 하나의 3문제를 다 풀면 오늘 연습 문제는 완료. 남은 자격증은 더 풀 수 있게 이어서 보여 줌
  const anySolved = quizzes.some((q) => solvedOf(q.id) === PER_DAY);
  // 연습 문제를 먼저 풀고 홈에 왔거나 체크를 저장하지 못했을 때: 다 푼 것을 확인하고 한 번만 다시 체크
  const quizLeft = months[month]?.[day]?.some((t) => t.id === "quiz" && !t.done) ?? false;
  const checked = useRef(false);
  useEffect(() => {
    if (!quizLeft || !anySolved || checked.current) return;
    checked.current = true;
    completeTask("quiz");
  }, [quizLeft, anySolved]);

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
  const left = quizzes.filter((q) => solvedOf(q.id) !== PER_DAY); // 오늘 3문제를 아직 다 풀지 않은 자격증
  const next = left[0] || quizzes[0]; // 지금 풀 자격증. 모두 풀었으면 첫 자격증을 다시 봄
  const quiz = next && {
    certId: next.id, solved: solvedOf(next.id), name: `${shortName(findCert(next.id))} ${ddayText(next)}`,
    left: quizzes.some((q) => solvedOf(q.id) === null) ? null : left.length // 푼 기록을 다 읽기 전에는 개수를 보여 주지 않음
  };
  const title = `${now.getMonth() + 1}월 공부 기록`;

  if (!days || (state === "error" && tasks.length === 0)) {
    const wait = state !== "error";
    return [title, "오늘 할 일"].map((name) => (
      <Card key={name} title={name}>
        <div className="sample-empty">
          <p role="status">{wait ? "기록을 불러오는 중이에요" : "기록을 불러오지 못했어요"}</p>
          {!wait && <button type="button" className="sample-more" onClick={() => { setState("loading"); setRetry(retry + 1); }}>다시 시도</button>}
        </div>
      </Card>
    ));
  }

  // 1일부터 오늘까지 날짜마다 끝낸 할 일
  const names = {};
  const done = Array.from({ length: now.getDate() }, (_, i) => {
    names[i + 1] = doneNames(days[two(i + 1)] || []);
    return names[i + 1].length;
  });

  return (
    <>
      <Card title={title}>
        <StudyRecord record={{ year: now.getFullYear(), month: now.getMonth() + 1, today: now.getDate(), done, names }} />
      </Card>
      <Card title="오늘 할 일" cardRef={taskCard}>
        {tasks.length > 0 ? <TaskList tasks={tasks} onToggle={toggle} quiz={quiz} /> : (
          <div className="sample-empty">
            <p>자격증을 담으면 할 일을 제안해 드려요</p>
            <Link className="btn" to="/certs" state={{ openFilter: true }}>추천 자격증 보기</Link>
          </div>
        )}
        <p className="sample-error" role="status">{message}</p>
      </Card>
    </>
  );
}
