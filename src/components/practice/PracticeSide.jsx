import { useState } from "react";
import { shortDate } from "../../lib/date.js";
import { ddayText, questionsOf } from "../../lib/quiz.js";
import { shownAnswer } from "../../lib/solvedToday.js";

const SHOWN = 3; // 처음에 보여 줄 다른 자격증 수
const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

// 연습 문제 오른쪽 칸 (넓은 화면에서만 보여요. 좁은 화면은 "지난 문제"·"자격증 바꾸기" 버튼을 씀)
// 시험 정보와 푼 개수 → 30일 문제 지도(누르면 그날 문제) → 다른 자격증(누르면 그 자격증 문제)
// questions: 이 자격증의 문제들. 불러오는 중이면 null / answers: 저장한 답 { 문제 id: 고른 보기 }
export default function PracticeSide({ item, list, day, questions, answers = {}, onPickDay, onPickCert }) {
  const { cert, exam, open } = item;
  const [more, setMore] = useState(false);
  const others = list.filter((x) => x.cert.id !== cert.id);
  const all = questions || [];
  const isSolved = (q) => shownAnswer(cert.id, q, open, answers) !== undefined; // 문제 칸과 같은 기준으로 셈
  const solved = all.filter(isSolved).length;

  function stateOf(d) {
    if (d > open) return ["is-locked", "아직 안 열림"];
    const today = questionsOf(all, d);
    const done = today.length > 0 && today.every(isSolved);
    return done ? ["is-done", "다 풀었어요"] : ["is-left", "남았어요"];
  }

  return (
    <aside className="practice-side" aria-label="시험 정보와 진도">
      <section>
        <div className="practice-side-cert">
          <h2>{cert.name}</h2>
          <span className="practice-dday">{ddayText({ dday: exam.dday })}</span>
        </div>
        <p>{exam.stage || "시험"} {shortDate(exam.examStart)} 시작{exam.unsure && " (날짜 확인 중)"}{all.length > 0 && ` · ${all.length}문제 중 ${solved}문제 풀었어요`}</p>
        <div className="practice-progress" aria-hidden="true"><i style={{ width: `${all.length > 0 ? (solved / all.length) * 100 : 0}%` }} /></div>
      </section>

      <section>
        <h2>30일 문제 지도</h2>
        <div className="practice-map">
          {DAYS.map((d) => {
            const [kind, label] = stateOf(d);
            return (
              <button key={d} type="button" className={`${kind}${d === open ? " is-today" : ""}`} disabled={d > open} aria-pressed={d === day}
                aria-label={`${d}일차${d === open ? " 오늘" : ""}, ${label}`} onClick={() => onPickDay(d)}>{d}</button>
            );
          })}
        </div>
        <p className="practice-legend" aria-hidden="true"><span className="is-done">다 풀었어요</span><span className="is-left">남았어요</span><span className="is-today">오늘</span><span className="is-locked">아직 안 열림</span></p>
      </section>

      {others.length > 0 && (
        <section>
          <h2>다른 자격증</h2>
          {(more ? others : others.slice(0, SHOWN)).map((x) => (
            <button key={x.cert.id} type="button" className="practice-other" onClick={() => onPickCert(x.cert.id)}>
              <span>{x.cert.name}</span><strong>{ddayText({ dday: x.exam.dday })}</strong>
            </button>
          ))}
          {others.length > SHOWN && <button type="button" className="practice-more" aria-expanded={more} onClick={() => setMore(!more)}>{more ? "접기" : `${others.length - SHOWN}개 더 보기`}</button>}
        </section>
      )}
    </aside>
  );
}
