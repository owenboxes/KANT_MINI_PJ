// 캐릭터 영상 목록: 이름 → 프레임 수 (24fps, media/이름/000.webp ...)
window.CLIPS = {"wave": 72, "hop": 57, "takeout": 63, "dig": 89, "seed": 133, "tuck": 76, "water": 93, "sprout": 92};
// 재생 속도: [몇 번째 프레임부터, 몇 배속] (1 = 원래 속도, 클수록 빠름)
window.SPEED = {
  wave: [[0, 1.3]],
  hop: [[0, 1.4]],
  takeout: [[0, 1.25]],
  seed: [[0, 1.2], [42, 1.5]],
  tuck: [[0, 1.8]],
  water: [[0, 1.7], [38, 1]],
  sprout: [[0, 1.3]]
};
