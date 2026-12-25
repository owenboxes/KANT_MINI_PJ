import { Link } from "react-router-dom";

// 끝낸 할 일의 이름들
export const doneNames = (tasks) => tasks.filter((t) => t.done).map((t) => t.text);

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
export default function TaskList({ tasks, onToggle, quiz }) {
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
