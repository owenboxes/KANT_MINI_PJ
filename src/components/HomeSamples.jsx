import StudyRecord from "./StudyRecord.jsx";
import { STUDY_MONTH, TODAY_TASKS, UPCOMING } from "../data/homeSample.js";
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
export default function HomeSamples() {
  const doneCount = TODAY_TASKS.filter((t) => t.done).length;
  return (
    <section className="home-samples" aria-label="로그인 후 화면 예시">
      <p className="sample-note">로그인하면 이렇게 보여요. 아래 기록은 모두 예시예요.</p>
      <div className="home-cards">
        <Card title={`${STUDY_MONTH.month}월 공부 기록`}>
          <StudyRecord record={STUDY_MONTH} />
        </Card>
        <Card title="오늘 할 일">
          <ul className="sample-list">
            {TODAY_TASKS.map((t) => (
              <li key={t.text} className={t.done ? "is-done" : ""}>
                <span className="sample-check" aria-hidden="true">{t.done ? "✓" : ""}</span>
                <span>{t.text}</span>
                <small>{t.done ? "완료" : "남음"}</small>
              </li>
            ))}
          </ul>
          <p className="sample-sum">{TODAY_TASKS.length}개 중 {doneCount}개 완료</p>
        </Card>
        <Card title="다가오는 일정">
          <ul className="sample-list">
            {UPCOMING.map((u) => (
              <li key={u.text}>
                <span className="sample-date">{u.date}</span>
                <span>{u.text}</span>
                <small>{u.dday}</small>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
}
