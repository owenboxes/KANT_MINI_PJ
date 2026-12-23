import { useState } from "react";
import StudyRecord from "./StudyRecord.jsx";
import { STUDY_MONTH, TODAY_TASKS } from "../data/homeSample.js";
import "../styles/homeSamples.css";

function Card({ title, children }) {
  return (
    <article className="soon sample">
      <div className="soon-head"><h2>{title}</h2><span className="soon-badge">예시</span></div>
      {children}
    </article>
  );
}

// 홈 카드 3장: 로그인 후 모습을 예시 데이터로 보여 줍니다. (이번 달 공부 기록 · 오늘 할 일 · 다가오는 일정)
// 오늘 할 일을 체크하면 달력의 오늘 칸 색과 공부한 날 수가 함께 바뀝니다. 저장하지 않아서 새로고침하면 처음으로 돌아갑니다.
export default function HomeSamples() {
  const [tasks, setTasks] = useState(TODAY_TASKS);
  const doneCount = tasks.filter((t) => t.done).length;
  // 달력의 마지막 값(오늘)을 지금 체크한 개수로 바꿔서 넘깁니다.
  const record = { ...STUDY_MONTH, done: [...STUDY_MONTH.done.slice(0, -1), doneCount] };

  function toggle(text) {
    setTasks(tasks.map((t) => (t.text === text ? { ...t, done: !t.done } : t)));
  }

  return (
    <section className="home-samples" aria-label="로그인 후 화면 예시">
      <p className="sample-note">로그인하면 이렇게 보여요. 아래 기록은 모두 예시예요.</p>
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
        {/* 다가오는 일정: 나래가 컴포넌트를 만드는 중. 완성되면 아래 article을 그 컴포넌트로 바꿉니다. */}
        <article className="soon">
          <div className="soon-head"><h2>다가오는 일정</h2><span className="soon-badge">로그인 후</span></div>
          <div className="soon-box">로그인하면 다가오는 시험 일정을 볼 수 있어요</div>
        </article>
      </div>
    </section>
  );
}
