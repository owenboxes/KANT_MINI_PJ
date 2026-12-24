import { useState } from "react";
import StudyRecord from "./StudyRecord.jsx";
import UpcomingSchedule from "./UpcomingSchedule.jsx";
import LoginPrompt, { LOGIN_NOTE } from "../common/LoginPrompt.jsx";
import useUser from "../../lib/useUser.js";
import { STUDY_MONTH, TODAY_TASKS } from "../../data/homeSample.js";
import { examEvents, checkGuide } from "../../lib/upcoming.js";
import "../../styles/homeSamples.css";

// status: 로그인 상태. 로그인하지 않았으면 내용을 흐리게 가리고 카드 안에 로그인 안내를 보여 줍니다.
// 확인하는 동안("loading")에도 가려서 예시가 내 기록처럼 보이지 않게 합니다.
function Card({ title, status, children }) {
  const locked = status !== "in";
  return (
    <article className={`soon sample${locked ? " is-locked" : ""}`}>
      <div className="soon-head"><h2>{title}</h2>{!locked && <span className="soon-badge">예시</span>}</div>
      <div className="sample-body">
        <div className="sample-content" inert={locked} aria-hidden={locked || undefined}>{children}</div>
        {status === "out" && <LoginPrompt text="로그인 시, 기능이 제공됩니다" note={false} />}
      </div>
    </article>
  );
}

// 홈 카드 3장: 이번 달 공부 기록·오늘 할 일은 로그인해야 쓸 수 있어요. 로그인 전에는 예시를 흐리게 가리고 로그인 버튼을 보여 줍니다.
// 로그인한 뒤에도 아직은 예시 데이터입니다. (C1·C3에서 내 기록으로 바꿈)
// 다가오는 일정은 가장 먼저 준비할 자격증(first: { id, name })의 실제 시험 일정이고, 추천 자격증이 없으면 안내만 나옵니다.
// 오늘 할 일을 체크하면 달력의 오늘 칸 색과 공부한 날 수가 함께 바뀝니다. 저장하지 않아서 새로고침하면 처음으로 돌아갑니다.
export default function HomeSamples({ first }) {
  const { status } = useUser();
  const [tasks, setTasks] = useState(TODAY_TASKS);
  const doneCount = tasks.filter((t) => t.done).length;
  // 달력의 마지막 값(오늘)을 지금 체크한 개수로 바꿔서 넘깁니다.
  const record = { ...STUDY_MONTH, done: [...STUDY_MONTH.done.slice(0, -1), doneCount] };

  function toggle(text) {
    setTasks(tasks.map((t) => (t.text === text ? { ...t, done: !t.done } : t)));
  }

  return (
    <section className="home-samples" aria-label="공부 기록과 일정">
      {status !== "loading" && <p className="sample-note">{status === "in" ? "공부 기록과 할 일은 예시예요." : `로그인하면 ${LOGIN_NOTE}`}</p>}
      <div className="home-cards">
        <Card title={`${STUDY_MONTH.month}월 공부 기록`} status={status}>
          <StudyRecord record={record} />
        </Card>
        <Card title="오늘 할 일" status={status}>
          <ul className="sample-list">
            {tasks.map((t) => (
              <li key={t.text} className={t.done ? "is-done" : ""}>
                <label className="sample-task">
                  <input type="checkbox" checked={t.done} onChange={() => toggle(t.text)} />
                  <span className="sample-check" aria-hidden="true">{t.done ? "✓" : ""}</span>
                  <span className="sample-text">{t.text}</span>
                  <small>{t.done ? "완료" : "남음"}</small>
                </label>
              </li>
            ))}
          </ul>
          <p className="sample-sum">{tasks.length}개 중 {doneCount}개 완료</p>
        </Card>
        <UpcomingSchedule events={first ? examEvents(first.id, first.name) : undefined} name={first?.name} guide={first ? checkGuide(first.id) : null} />
      </div>
    </section>
  );
}
