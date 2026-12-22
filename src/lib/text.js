// 값이 비었거나 "확인 중"이면 "확인 중"으로 보여 줍니다. (React가 글자를 안전하게 처리하므로 별도 이스케이프 불필요)
export function show(value) {
  if (value === null || value === undefined || value === "" || value === "확인 중") return "확인 중";
  return String(value);
}

export function isPending(value) {
  return value === null || value === undefined || value === "" || value === "확인 중";
}
