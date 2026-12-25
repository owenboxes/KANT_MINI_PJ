import { useState } from "react";
import MyCards from "./MyCards.jsx";
import SampleCards from "./SampleCards.jsx";
import UpcomingSchedule from "./UpcomingSchedule.jsx";
import { LOGIN_NOTE } from "../common/LoginPrompt.jsx";
import useUser from "../../lib/useUser.js";
import { examEvents, checkGuide } from "../../lib/upcoming.js";
import "../../styles/homeSamples.css";

// 홈 카드 3장. (MyCards: 로그인했을 때 / SampleCards: 로그인하지 않았을 때)
// 이번 달 공부 기록·오늘 할 일은 로그인하면 내 기록, 로그인하지 않으면 흐린 예시입니다.
// 다가오는 일정은 가장 먼저 준비할 자격증(first: { id, name })의 실제 시험 일정이고, 추천 자격증이 없으면 안내만 나옵니다.
export default function HomeSamples({ first, picks }) {
  const { status } = useUser();
  const [opened, setOpened] = useState(""); // "예시 보기"를 누른 카드 제목. 비어 있으면 닫힘
  if (status === "in" && opened) setOpened(""); // 로그아웃했을 때 다시 흐린 화면부터 시작

  return (
    <section className="home-samples" aria-label="공부 기록과 일정">
      {status === "out" && <p className="sample-note">로그인하면 {LOGIN_NOTE}</p>}
      <div className="home-cards">
        {status === "in" ? <MyCards first={first} picks={picks} /> : <SampleCards status={status} opened={opened} setOpened={setOpened} />}
        <UpcomingSchedule events={first ? examEvents(first.id, first.name) : undefined} name={first?.name} guide={first ? checkGuide(first.id) : null} />
      </div>
    </section>
  );
}
