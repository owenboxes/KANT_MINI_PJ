// 날짜 계산과 글자 바꾸기를 모아 둔 곳. 날짜는 "2026-12-24" 모양의 글자로 다룹니다. 담당: 영성
// 이 모양은 글자끼리 비교해도(<, >=) 날짜 순서와 같아요.

// 7 → "07"
export const two = (n) => String(n).padStart(2, "0");

// 날짜 → "2026-12-24" (사용자 기기 기준)
export const toDateText = (date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;

// "2026-12-24" → 하루에 1씩 커지는 번호. 두 날짜를 빼면 며칠 차이인지 나와요.
// 시각이나 시간대 때문에 하루가 어긋나지 않게 UTC로 바꿔서 셉니다.
export const dayNumber = (text) => Date.parse(`${text}T00:00:00Z`) / 86400000;

// "2026-12-24" → "12월 24일"
export const shortDate = (text) => `${Number(text.slice(5, 7))}월 ${Number(text.slice(8))}일`;

// 달력을 그릴 때: 요일 이름과, 그 달의 1일 앞 빈칸 수·마지막 날짜 (month는 1~12)
export const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
export const monthShape = (year, month) => ({ blanks: new Date(year, month - 1, 1).getDay(), lastDay: new Date(year, month, 0).getDate() });

// "12월 24일 ~ 12월 28일". 하루면 "12월 24일"
export const dateRange = (from, to) => (from === to ? shortDate(from) : `${shortDate(from)} ~ ${shortDate(to)}`);
