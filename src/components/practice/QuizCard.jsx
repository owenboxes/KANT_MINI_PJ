import { useEffect, useRef } from "react";

// 문제 하나: 말풍선(문제) → 보기 4개 → 정답과 해설.
// onFinish: 오늘 문제를 다 풀었을 때 "결과 보기"를 누르면 부름. 아직이면 null
// picked: 고른 보기 번호(1~4), 아직 안 골랐으면 undefined / results: 그날 문제들의 결과 [true, false, undefined]
export default function QuizCard({ question, day, index, results, picked, onPick, onRetry, onMove, onFinish }) {
  const { question: text, code, choices, answer, explain, status } = question;
  const done = picked !== undefined;
  const right = picked === answer;
  const left = results.findIndex((r) => r === undefined); // 아직 안 푼 첫 문제
  const next = index < results.length - 1 ? index + 1 : left;
  const title = useRef(null);
  const moved = useRef(false);

  // 다른 문제로 넘어가면 화면 읽기 프로그램과 키보드도 새 문제로 옮겨 감
  useEffect(() => {
    if (moved.current) title.current?.focus();
    moved.current = false;
  }, [question.id]);
  function move(to) {
    moved.current = true;
    onMove(to);
  }

  return (
    <>
      <div className="practice-talk">
        <div className="practice-bubble">
          <div className="practice-bubble-top">
            <p>{day}일차 {index + 1}번 문제{status === "확인 중" && <span className="practice-tag">확인 중</span>}</p>
            {done && <span className={`practice-tag ${right ? "is-right" : "is-wrong"}`}>{right ? "맞았어요" : "틀렸어요"}</span>}
          </div>
          <h2 ref={title} tabIndex={-1}>{text}</h2>
          {code && <Code text={code} />}
          <div className="practice-steps">
            {results.map((r, i) => (
              <button key={i} type="button" className={r !== undefined || i === index ? "is-on" : ""} aria-current={i === index ? "step" : undefined}
                aria-label={`${i + 1}번 문제${r === undefined ? "" : r ? ", 맞았어요" : ", 틀렸어요"}`} onClick={() => i !== index && move(i)}><i /></button>
            ))}
          </div>
        </div>
      </div>

      {/* key: 앞 문제의 정답 색이 다음 문제에 잠깐 남지 않게 새로 그림 */}
      <div key={question.id} className="practice-choices" role="group" aria-label="보기">
        {choices.map((choice, i) => {
          const number = i + 1;
          const isAnswer = done && number === answer;
          const isMiss = done && number === picked && !right;
          return (
            <button key={number} type="button" className={`practice-choice${isAnswer ? " is-right" : ""}${isMiss ? " is-wrong" : ""}`} disabled={done} onClick={() => onPick(number)}>
              <i>{number}</i><span>{choice}</span>{isAnswer && <em>정답</em>}{isMiss && <em>내가 고른 답</em>}
            </button>
          );
        })}
      </div>

      <div className="practice-result" role="status">
        {done && (
          <div className="practice-explain">
            <div>
              <h3>{right ? "딩동댕! 맞았어요" : `아쉬워요, 정답은 ${answer}번이에요`}</h3>
              <p>{explain}</p>
              {left === -1 && <p><strong>{day}일차 문제를 모두 풀었어요!</strong></p>}
            </div>
            <div className="practice-actions">
              <button type="button" className="btn-sub" onClick={onRetry}>다시 풀기</button>
              {next !== -1 && <button type="button" className="btn" onClick={() => move(next)}>다음 문제 풀기</button>}
              {onFinish && <button type="button" className={left === -1 && index < results.length - 1 ? "btn-sub" : "btn"} onClick={onFinish}>결과 보기</button>}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// 문제 속 코드. 가로 스크롤 없이 다 보이게, 가장 긴 줄에 맞춰 글자를 줄이고(practice.css) 그래도 길면 줄을 바꿈
function Code({ text }) {
  const lines = text.split("\n");
  const longest = Math.max(...lines.map(widthOf));
  return (
    <pre className="practice-code" style={{ "--cols": longest }}>
      <code>{lines.map((line, i) => <span key={i} style={{ "--indent": Math.min(12, line.search(/\S|$/)) }}>{line || " "}</span>)}</code>
    </pre>
  );
}
// 글자 칸 수. 코드 글꼴은 한글이 영문의 두 배 폭
const widthOf = (line) => [...line].reduce((sum, c) => sum + (c > "\u1100" ? 2 : 1), 0);
