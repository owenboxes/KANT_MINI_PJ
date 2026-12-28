import { Link } from "react-router-dom";

// 끝낸 할 일의 이름들
export const doneNames = (tasks) => tasks.filter((t) => t.done).map((t) => t.text);

// 연습 문제 줄: 직접 체크하지 않고, 자격증 하나의 3문제를 다 풀면 자동으로 체크돼요. 버튼을 누르면 연습 문제 화면으로 갑니다.
// certId: 지금 풀 자격증. 없으면 연습 문제 화면이 알아서 고름 / name: 그 자격증의 이름과 D-day / solved: 그 자격증에서 오늘 푼 문제 수. 모르면 null
// left: 오늘 문제가 남은 추천 자격증 수(지금 풀 자격증도 셈). 모르면 null
function QuizTask({ done, solved, certId, name, left = null }) {
  const allDone = done && left === 0;
  const started = !allDone && solved > 0 && solved < 3;
  const count = started && done ? ` ${solved} / 3` : ""; // 하나를 끝낸 뒤에는 어느 자격증의 개수인지 알 수 있게 이름 옆에 붙임
  const more = done ? `남은 자격증 ${left}개` : `외 ${left - 1}개`;
  return (
    <div className="sample-task sample-quiz">
      <span className="sample-check" aria-hidden="true">
        {done ? "✓" : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z" /></svg>}
      </span>
      <span className="sample-quiz-name">
        <span className="sample-text">오늘의 연습 문제 3개</span>
        {started && !done && <b>{solved} / 3</b>}
        {done && <span className="sample-sr">완료</span>}
        {name && <small>{allDone ? "오늘 문제를 모두 풀었어요" : `${name}${count}${left > (done ? 0 : 1) ? ` · ${more}` : ""}`}</small>}
      </span>
      <Link className={`sample-go${done ? " is-sub" : ""}`} to="/practice" state={{ certId }}>
        {started ? "이어 풀기" : !done ? "풀러 가기" : left > 0 ? "더 풀기" : "다시 보기"}
      </Link>
    </div>
  );
}

// 할 일 목록. 예시와 내 기록이 같이 씁니다. quiz: 연습 문제 줄에 넘길 값 { certId, name, solved, left }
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
