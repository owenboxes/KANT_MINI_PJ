// 자격증마다 오늘 열린 연습 문제 3개 중 몇 개를 풀었는지 알려 주는 훅. 홈의 "오늘 할 일"이 씁니다. 담당: 영성
//
//   const solvedOf = useQuizToday(["programming", "webdesign"], "2026-12-24");
//   solvedOf("programming")   푼 문제 수(0~3). 아직 읽는 중이거나 읽지 못했으면 null
// 자격증은 오늘 풀 문제가 있는 것만 넘기세요. (quiz.js의 todayQuizzes)
import { useEffect, useState } from "react";
import { loadQuiz } from "../data/quiz/index.js";
import { openDay, questionsOf } from "./quiz.js";
import { isTodaysAnswer } from "./solvedToday.js";
import { loadAnswers } from "./userStore.js";
import useUser from "./useUser.js";

export default function useQuizToday(certIds, date) {
  const { answers } = useUser();
  const [found, setFound] = useState({}); // { "programming 2026-12-24": 오늘 문제의 id들 }
  const list = certIds.join(" ");

  useEffect(() => {
    let alive = true;
    for (const certId of list ? list.split(" ") : []) {
      Promise.all([loadQuiz(certId), loadAnswers(certId)])
        .then(([quiz, ok]) => {
          if (!alive || !ok) return;
          const ids = questionsOf(quiz.questions, openDay(certId)).map((q) => q.id);
          setFound((old) => ({ ...old, [`${certId} ${date}`]: ids }));
        })
        .catch((error) => console.error("연습 문제를 불러오지 못했어요.", error)); // 몇 개 풀었는지만 안 보이고, 버튼은 그대로 쓸 수 있음
    }
    return () => { alive = false; };
  }, [list, date]);

  return (certId) => {
    const ids = found[`${certId} ${date}`];
    const mine = answers[certId];
    return ids?.length && mine ? ids.filter((id) => mine[id] !== undefined && isTodaysAnswer(certId, id)).length : null;
  };
}
