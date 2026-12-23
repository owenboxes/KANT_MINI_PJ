// 자격증 id → 연습 문제 목록 (담당: 4번 연습 문제)
import part1 from "./programming-1.js";
import part2 from "./programming-2.js";
import part3 from "./programming-3.js";

export const QUIZ = {
  programming: [...part1, ...part2, ...part3]
};
