// 값이 비었거나 "확인 중"이면 "확인 중"으로 보여 줍니다. (React가 글자를 안전하게 처리하므로 별도 이스케이프 불필요)
export function show(value) {
  if (value === null || value === undefined || value === "" || value === "확인 중") return "확인 중";
  return String(value);
}

export function isPending(value) {
  return value === null || value === undefined || value === "" || value === "확인 중";
}

// 외부 주소가 http:// 또는 https:// 로 시작할 때만 링크로 씁니다. (그 외는 글자로 표시)
export function isExternalUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value);
}

// 지원 제도 값: true → "지원 대상", false → "해당 없음", 빈 값·"확인 중" → "확인 중"
export function supportText(value) {
  if (value === true) return "지원 대상";
  if (value === false) return "해당 없음";
  return show(value);
}

// "연 4회 (2026년 기준)" → { main: "연 4회", note: "2026년 기준" }. 끝에 괄호 설명이 없으면 note는 빈 글자
export function splitNote(value) {
  const text = show(value);
  const m = /^(.+?)\s*\(([^()]*)\)$/.exec(text);
  return m ? { main: m[1], note: m[2] } : { main: text, note: "" };
}

// 합격률: 숫자면 %를 붙이고, 시험이 없는 단계(null)는 빼고 보여 줍니다.
export function passRateText(passRate) {
  const { written, practical, year } = passRate || {};
  const parts = [["필기", written], ["실기", practical]]
    .filter(([, v]) => !isPending(v))
    .map(([label, v]) => `${label} ${v}${typeof v === "number" ? "%" : ""}`);
  if (parts.length === 0) return "확인 중";
  return `${parts.join(" · ")} (${isPending(year) ? "기준 연도 확인 중" : `${year}년 기준`})`;
}

// 응시 자격: "A, B, C 등 중 하나 (메모)" → { items: ["A", "B", "C"], note: "메모" }. 여러 조건이 아니면 items는 빈 배열
export function eligibilityConditions(value) {
  const { main, note } = splitNote(value);
  if (!/중 하나$/.test(main)) return { items: [], note: "" };
  const items = main.replace(/\s*(등\s*)?(조건\s*)?중 하나$/, "").split(/,\s*|\s등\s/).filter(Boolean);
  return { items, note };
}
