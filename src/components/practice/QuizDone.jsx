import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// 오늘 문제를 모두 풀었을 때: 맞힌 개수 → 홈으로 돌아가기 → 문제별 맞음/틀림
// results: 문제들의 결과 [true, false, true] / onReview(i): i번째 문제를 다시 보기
export default function QuizDone({ results, onReview }) {
  const title = useRef(null);
  useEffect(() => { title.current?.focus({ preventScroll: true }); }, []); // 화면 읽기 프로그램이 결과를 바로 읽게

  return (
    <>
      <div className="practice-talk">
        <div className="practice-bubble">
          <h2 ref={title} tabIndex={-1}>오늘의 {results.length}문제를 모두 풀었어요!</h2>
          <p className="practice-done-text">{results.length}문제 중 {results.filter(Boolean).length}문제를 맞혔어요. 홈에서 오늘 할 일과 공부 기록을 확인해 보세요.</p>
          <div className="practice-actions">
            <Link className="btn" to="/home" state={{ showTasks: true }}>홈에서 확인하기</Link>
            <button type="button" className="btn-sub" onClick={() => onReview(0)}>문제 다시 보기</button>
          </div>
        </div>
      </div>
      <div className="practice-done-list" role="group" aria-label="문제별 결과">
        {results.map((right, i) => (
          <button key={i} type="button" className="practice-choice" onClick={() => onReview(i)}>
            <span>{i + 1}번 문제</span>
            <em className={`practice-tag ${right ? "is-right" : "is-wrong"}`}>{right ? "맞음" : "틀림"}</em>
          </button>
        ))}
      </div>
    </>
  );
}
