import { useState } from "react";
import StudyRecord from "./StudyRecord.jsx";
import UpcomingSchedule from "./UpcomingSchedule.jsx";
import { STUDY_MONTH, TODAY_TASKS } from "../../data/homeSample.js";
import { examEvents, checkGuide } from "../../lib/upcoming.js";
import "../../styles/homeSamples.css";

function Card({ title, children }) {
  return (
    <article className="soon sample">
      <div className="soon-head"><h2>{title}</h2><span className="soon-badge">예시</span></div>
      {children}
    </article>
  );
}

// 홈 카드 3장: 이번 달 공부 기록·오늘 할 일은 로그인 후 모습을 예시 데이터로 보여 줍니다.
// 다가오는 일정은 가장 먼저 준비할 자격증(first: { id, name })의 실제 시험 일정이고, 추천 자격증이 없으면 안내만 나옵니다.
// 오늘 할 일을 체크하면 달력의 오늘 칸 색과 공부한 날 수가 함께 바뀝니다. 저장하지 않아서 새로고침하면 처음으로 돌아갑니다.
export default function HomeSamples({ first }) {
  const [tasks, setTasks] = useState(TODAY_TASKS);
  const doneCount = tasks.filter((t) => t.done).length;
  // 달력의 마지막 값(오늘)을 지금 체크한 개수로 바꿔서 넘깁니다.
  const record = { ...STUDY_MONTH, done: [...STUDY_MONTH.done.slice(0, -1), doneCount] };

  function toggle(text) {
    setTasks(tasks.map((t) => (t.text === text ? { ...t, done: !t.done } : t)));
  }

  return (
    <section className="home-samples" aria-label="로그인 후 화면 예시">
      <p className="sample-note">로그인하면 이렇게 보여요. 공부 기록과 할 일은 예시예요.</p>
      <div className="home-cards">
        <Card title={`${STUDY_MONTH.month}월 공부 기록`}>
          <StudyRecord record={record} />
        </Card>
        <Card title="오늘 할 일">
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
