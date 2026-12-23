// 자라봄 캐릭터 움직임 설정 (12/22 민규)
// 영성 님 시안의 clips.js 값을 그대로 옮겼어요. media 폴더의 이름·번호는 바꾸지 않아요.
// 이미지 위치: public/zarabom/media/동작이름/000.webp … (763×640, 배경 투명, 24장/초)

// 동작 이름 → 장면 수. 아직 영상이 없는 동작은 null (자리만 정해 둠)
export const CLIPS = {
  // 영성 님 index 시안에 있는 동작
  wave: 72, hop: 57, takeout: 63, dig: 89, seed: 133, tuck: 76, water: 93, sprout: 92,
  // 영성 님 home 시안 이름 (파일을 받으면 장면 수 채우기)
  study: null,   // 낮: 책상에서 공부
  tidy: null,    // 저녁 시작: 책상 정리
  rest: null,    // 저녁: 쉬기
  pajama: null,  // 밤 시작: 잠옷 넣기·갈아입기
  sleep: null,   // 밤: 자기
  grow: null,    // 달성도 67~99%: 새싹이 자람
  bloom: null    // 달성도 100%: 꽃이 핌
};

// 재생 속도: [몇 번째 장면부터, 몇 배속]
// 12/23 민규 요청: 모든 동작을 평균 배속 하나로 통일 (그전 동작별 실제 배속 1.3~4의 평균 ≈ 2.7)
// 12/23 영성 요청: 전체적으로 아주 살짝 느리게 (2.7 → 2.2). 아래 홈·화분 속도는 약 10% 낮춤
const AVG = 2.2;
export const SPEED = {
  wave: [[0, AVG]],
  hop: [[0, AVG]],
  takeout: [[0, AVG]],
  dig: [[0, AVG]],
  seed: [[0, AVG]],
  tuck: [[0, AVG]],
  water: [[0, AVG]],
  sprout: [[0, AVG]]
};

// 일부 장면만 쓰는 동작: [시작, 끝) 장면 번호. 이미지 파일은 그대로 두고 재생할 때만 건너뛰어요.
// 12/23 민규 요청: 신분 확인 연출 초반이 길어서 점프 끝의 멈춤(48~56)과 삽 꺼내기 앞의 서 있는 장면(0~7)을 뺐어요.
export const TRIM = {
  hop: [0, 48],
  takeout: [8, 63]
};

// 질문 화면(index): 단계 번호 → 재생할 동작 (영성 님 시안 흐름)
export const INDEX_MOTION = {
  1: { play: ["wave"] },                       // 신분 고르기: 인사
  2: { play: ["hop", "takeout", "dig"] },      // 연출: 깡충 → 삽 꺼내기 → 땅 파기
  3: { play: [] },                             // 관심 분야 고르기: 마지막 장면에서 대기
  4: { play: ["seed"] },                       // 학력 고르기: 씨앗 심고 덮기
  5: { play: ["tuck", "water", "sprout"] }     // 연출: 삽 넣기 → 물 주기 → 새싹
};

// 홈: 시간대 (영성 님 제안: 낮 8~18시, 저녁 18~22시, 밤 22~8시)
export function partOfDay(date = new Date()) {
  const h = date.getHours();
  if (h >= 8 && h < 18) return "day";
  if (h >= 18 && h < 22) return "evening";
  return "night";
}

// 홈: 상황 → 동작. play는 한 번씩 차례로, loop는 그 뒤에 계속 반복
export function homeMotion({ hasPicks, part }) {
  if (!hasPicks) return { play: ["wave"], loop: null };            // 조건 고르기 전: 인사하고 대기
  if (part === "day") return { play: [], loop: "study" };         // 낮: 공부하는 모습
  if (part === "evening") return { play: ["tidy"], loop: "rest" }; // 저녁: 책상 정리 → 쉬기
  return { play: ["pajama"], loop: "sleep" };                      // 밤: 잠옷 → 자기
}

// 과제 달성도(0~100) → 씨앗 단계와 그때 한 번 재생할 동작
export function progressMotion(percent) {
  if (percent >= 100) return { stage: "꽃", play: ["water", "bloom"] };
  if (percent >= 67) return { stage: "자라는 새싹", play: ["water", "grow"] };
  if (percent >= 34) return { stage: "새싹", play: ["water", "sprout"] };
  if (percent > 0) return { stage: "씨앗에 물", play: ["water"] };
  return { stage: "씨앗", play: [] };
}

// ───── 홈 맨 위 캐릭터 (영성 님 home 시안 home.js 값 그대로, 12/22) ─────
// 동작 이름: 이미지 수 (이미지는 912×640 canvas 오른쪽에 맞춰 그림)
export const HOME_CLIPS = { hello: 111, pour: 62, desk: 80, studyin: 24, study: 78, tidy: 96, wear: 96, sleep: 98 };
// 재생 속도 (wake는 wear를 거꾸로 재생할 때)
export const HOME_SPEED = { hello: 1.17, pour: 0.9, desk: 1, studyin: 0.9, study: 0.77, tidy: 1.17, wear: 0.77, wake: 1, sleep: 0.72 };
// "내 자격증 여정" 화분 든 자라봄 (영성 home 시안 POT 값)
// walk·stop: 이미지 수, speed: 걷기 재생 속도, pace: 1초에 가는 거리(px), show: 도착 뒤 동작 속도, join: 멈춤 동작과 자세가 같은 걷기 이미지 번호
export const POT = { walk: 53, stop: 96, speed: 1.26, pace: 65, show: 0.9, join: 46, width: 208, height: 276 };
// 장면 (12/23 영성 결정): 깨어 있을 때(오전 8시 ~ 밤 10시) = 인사 → 물 주기와 책상 공부를 번갈아 반복, 밤 = 잠옷 → 자기 반복(깰 때 잠옷 거꾸로)
// 동작 이름 대신 { clip, from, back }을 쓰면 그 동작의 from번째 장면부터만 재생하고, back이면 거꾸로 재생
const CAN_OUT = { clip: "hello", from: 75 };             // 물뿌리개 꺼내기 (인사 동작의 뒷부분)
const CAN_AWAY = { clip: "hello", from: 75, back: true }; // 물뿌리개 넣기
// acts: 차례로 돌아가며 하는 일. enter → loop를 times번 → leave. rest는 loop 사이에 쉬는 시간(ms), times가 없으면 계속 반복
export const HOME_SCENES = {
  awake: {
    intro: ["hello"],
    acts: [
      { enter: [CAN_OUT], loop: "pour", times: 5, rest: 1600, leave: [CAN_AWAY] }, // 처음에는 인사가 물뿌리개를 든 채 끝나서 enter를 건너뜀
      { enter: ["desk", "studyin"], loop: "study", times: 5, leave: ["tidy"] }
    ]
  },
  night: { intro: ["wear"], acts: [{ loop: "sleep" }], outro: ["wear", true] }
};
// 시간대 → 장면. 낮과 저녁은 하늘 색만 다르고 하는 일은 같음
export const homeScene = (part) => (part === "night" ? "night" : "awake");
