import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import character from "../../assets/ddajago-char-transparent-v2.webp";
import useUser from "../../lib/useUser.js";
import useMyCerts from "../../lib/useMyCerts.js";
import { loadMonth, today } from "../../lib/userStore.js";
import { readLastFilters } from "../../lib/lastFilters.js";
import { daysTogether, introText } from "../../lib/stickers.js";

// 마이페이지 맨 위 프로필: 이름, 한 줄 소개, 함께한 날, 숫자 3개
// "2 / 30"처럼 전체 수와 비교하는 표시는 넣지 않아요. (아래 급수를 추천에서 숨겨서 30개를 채울 수 없음)
export default function ProfileCard() {
  const { user, joinedAt, ownedCerts, months } = useUser();
  const { my } = useMyCerts();
  const [filters] = useState(readLastFilters);
  const [failed, setFailed] = useState(false);
  const { month } = today();

  useEffect(() => {
    let alive = true;
    loadMonth(month).then((ok) => alive && setFailed(!ok));
    return () => { alive = false; };
  }, [month]);

  const intro = introText(filters);
  const days = months[month];
  const studied = days ? Object.values(days).filter((tasks) => tasks.some((t) => t.done)).length : null; // null: 아직 못 읽음
  const isNew = ownedCerts.length === 0 && my.added.length === 0 && studied === 0;
  const stats = [
    { name: "모은 스티커", value: ownedCerts.length, unit: "개", main: true },
    { name: "직접 담은 자격증", value: my.added.length, unit: "개" },
    { name: "이번 달 공부", value: studied, unit: "일" }
  ];

  return (
    <section className="mypage-profile" aria-labelledby="mypage-name">
      <div className="mypage-face"><img src={character} width="324" height="373" alt="" /></div>
      <div className="mypage-who">
        <h1 id="mypage-name">{user.name} 님</h1>
        <p className="mypage-intro">{intro || "관심 분야를 고르면 소개가 채워져요"}</p>
        {joinedAt && <p className="mypage-days">따자go와 함께한 지 {daysTogether(joinedAt)}일째</p>}
      </div>
      <Link className={intro ? "btn-sub mypage-pick" : "btn mypage-pick"} to="/certs" state={{ openFilter: true }}>
        {intro ? "조건 바꾸기" : "조건 고르기"}
      </Link>
      {isNew ? (
        <div className="mypage-stats is-new">
          <strong>첫 스티커를 모아 볼까요?</strong>
          <p>이미 딴 자격증이 있다면 아래에서 눌러 등록해 주세요</p>
        </div>
      ) : (
        <dl className="mypage-stats">
          {stats.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd className={s.main ? "is-main" : ""}>
                {s.value === null
                  ? <span aria-label={failed ? "불러오지 못했어요" : "불러오는 중"}>–</span>
                  : <>{s.value}<small>{s.unit}</small></>}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
