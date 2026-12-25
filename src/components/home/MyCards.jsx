import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import StudyRecord from "./StudyRecord.jsx";
import TaskList, { doneNames } from "./TaskList.jsx";
import { findCert } from "../../data/certs.js";
import { dailyTasks } from "../../lib/dailyTasks.js";
import { two } from "../../lib/date.js";
import { PER_DAY, isQuizOpen } from "../../lib/quiz.js";
import { shortName } from "../../lib/stickers.js";
import useQuizToday from "../../lib/useQuizToday.js";
import useUser from "../../lib/useUser.js";
import { completeTask, setTaskDone, startToday, today } from "../../lib/userStore.js";

// 로그인했을 때의 공부 기록·오늘 할 일 카드 (내 기록). 담당: 영성
// first: 가장 먼저 준비할 자격증 { id, name }. 이 자격증으로 오늘 할 일을 고릅니다. 없으면 null
// picks: 추천 자격증 id를 순서대로. 이 중 오늘 풀 문제가 있는 첫 자격증으로 연습 문제를 풉니다
export default function MyCards({ first, picks }) {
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
    names[i + 1] = doneNames(days[two(i + 1)] || []);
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
