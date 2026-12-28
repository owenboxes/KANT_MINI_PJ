// 오늘 열린 연습 문제 3개 중 몇 개를 풀었는지 알려 주는 훅. 홈의 "오늘 할 일"이 씁니다. 담당: 영성
//
//   const { open, solved } = useQuizToday("programming", "2026-12-24");
//   open    오늘 풀 문제가 열려 있는지
//   solved  푼 문제 수(0~3). 아직 읽는 중이거나 읽지 못했으면 null
import { useEffect, useState } from "react";
import { loadQuiz } from "../data/quiz/index.js";
import { isQuizOpen, openDay, questionsOf } from "./quiz.js";
import { isTodaysAnswer } from "./solvedToday.js";
import { loadAnswers } from "./userStore.js";
import useUser from "./useUser.js";

export default function useQuizToday(certId, date) {
  const { answers } = useUser();
  const [found, setFound] = useState(null); // { key, ids }: 오늘 문제의 id
  const open = Boolean(certId) && isQuizOpen(certId);
  const key = `${certId} ${date}`;

  useEffect(() => {
    if (!open) return undefined;
    let alive = true;
    Promise.all([loadQuiz(certId), loadAnswers(certId)])
      .then(([quiz, ok]) => alive && ok && setFound({ key, ids: questionsOf(quiz.questions, openDay(certId)).map((q) => q.id) }))
      .catch((error) => console.error("연습 문제를 불러오지 못했어요.", error)); // 몇 개 풀었는지만 안 보이고, 버튼은 그대로 쓸 수 있음
    return () => { alive = false; };
  }, [certId, open, key]);

  const mine = answers[certId];
  const ready = open && found?.key === key && found.ids.length > 0 && mine;
  return { open, solved: ready ? found.ids.filter((id) => mine[id] !== undefined && isTodaysAnswer(certId, id)).length : null };
}
