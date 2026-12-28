import { useState } from "react";
import StudyRecord from "./StudyRecord.jsx";
import TaskList, { doneNames } from "./TaskList.jsx";
import { STUDY_MONTH, TODAY_TASKS } from "../../data/homeSample.js";

// 로그인하지 않았을 때의 카드: 흐린 예시 + 로그인 안내 문구. 담당: 영성
// 로그인 버튼은 헤더에 있어서 카드에는 넣지 않아요.
// "예시 보기"를 누르면 두 카드의 예시가 선명해지고, 체크도 눌러 볼 수 있어요. 저장하지 않습니다.
// status가 "loading"(확인 중)일 때도 가려서 예시가 내 기록처럼 보이지 않게 합니다.
export default function SampleCards({ status, opened, setOpened }) {
  const [tasks, setTasks] = useState(TODAY_TASKS);
  const names = doneNames(tasks);
  // 달력의 마지막 값(오늘)을 지금 체크한 개수로 바꿔서 넘깁니다.
  const record = { ...STUDY_MONTH, done: [...STUDY_MONTH.done.slice(0, -1), names.length], names: { [STUDY_MONTH.today]: names } };
  const toggle = (task) => setTasks(tasks.map((t) => (t.text === task.text ? { ...t, done: !t.done } : t)));
  const locked = !opened;

  const cards = [
    [`${STUDY_MONTH.month}월 공부 기록`, <StudyRecord record={record} />],
    ["오늘 할 일", <TaskList tasks={tasks} onToggle={toggle} />]
  ];
  return cards.map(([title, content]) => (
    <article key={title} className={`soon sample${locked ? " is-locked" : ""}`}>
      <div className="soon-head">
        <h2>{title}</h2>
        {!locked && (
          <span className="sample-tools">
            <span className="soon-badge">예시</span>
            {/* 누른 카드의 버튼이 사라지므로 키보드 초점을 "예시 닫기"로 옮김 */}
            <button type="button" className="sample-more" autoFocus={opened === title} onClick={() => setOpened("")}>예시 닫기</button>
          </span>
        )}
      </div>
      <div className="sample-body">
        <div className="sample-content" inert={locked} aria-hidden={locked || undefined}>{content}</div>
        {/* 예시를 볼 때도 지우지 않고 투명하게만 해서, 안내가 서서히 사라지고 다시 나타나게 함 */}
        {status === "out" && (
          <div className="sample-cover" inert={!locked} aria-hidden={!locked || undefined}>
            <p>로그인 시, 기능이 제공됩니다</p>
            <button type="button" className="sample-more" onClick={() => setOpened(title)}>예시 보기</button>
          </div>
        )}
      </div>
    </article>
  ));
}
