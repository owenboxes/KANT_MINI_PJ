// 연습 문제 데이터 검사. 실행: node src/data/quiz/check.mjs
// certs.js와 연결이 맞는지, 빠지거나 잘못된 칸이 없는지 봅니다. 잘못된 곳이 있으면 알려 주고 실패로 끝나요.
import { readFileSync, readdirSync } from "node:fs";
import { CERTS, findCert } from "../certs.js";
import { QUIZ, loadQuiz } from "./index.js";

const errors = [];
const isText = (v) => typeof v === "string" && v.trim() !== "";
const isDay = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);
const repeated = (list) => [...new Set(list.filter((v, i) => list.indexOf(v) !== i))];

// 1. 자격증 30종이 certs.js와 똑같이 있는지
const ids = QUIZ.map((q) => q.id);
CERTS.filter((c) => !ids.includes(c.id)).forEach((c) => errors.push(`${c.id}: index.js에 없음`));
repeated(ids).forEach((id) => errors.push(`${id}: index.js에 두 번 있음`));

// 문제 파일을 만들고 parts에 안 적은 것이 있는지
const here = new URL("./", import.meta.url);
const indexText = readFileSync(new URL("index.js", here), "utf8");
readdirSync(here).filter((f) => /-\d+\.js$/.test(f) && !indexText.includes(`import("./${f}")`)).forEach((f) => errors.push(`${f}: index.js의 parts에 없음`));

for (const { id, subjects, source, readyDays, parts } of QUIZ) {
  const cert = findCert(id);
  if (!cert) {
    errors.push(`${id}: certs.js에 없는 자격증`);
    continue;
  }

  // 2. 과목과 근거
  const written = cert.studyOrder.filter((s) => !s.startsWith("실기:"));
  const expected = (written.length > 0 ? written : cert.studyOrder).map((s) => s.replace(/^(실기|1차|2차):\s*/, ""));
  if (subjects.join("|") !== expected.join("|")) errors.push(`${id}: 과목이 certs.js와 다름 (${expected.join(", ")})`);
  if (!["확인 중", "확인 완료"].includes(source.status)) errors.push(`${id}: source.status는 "확인 중" 또는 "확인 완료"`);
  if (source.url !== null && !/^https?:\/\//.test(source.url)) errors.push(`${id}: source.url은 http로 시작하는 주소 또는 null`);
  if (source.checkedAt !== null && !isDay(source.checkedAt)) errors.push(`${id}: source.checkedAt은 실제 날짜 YYYY-MM-DD 또는 null`);
  if (source.status === "확인 완료" && !(source.url && source.checkedAt)) errors.push(`${id}: 확인 완료면 출제기준 주소와 비교한 날이 있어야 함`);
  if (parts.length === 0) {
    if (readyDays !== 0) errors.push(`${id}: 문제 파일이 없으면 readyDays는 0`);
    continue;
  }

  // 3. 문제 한 개씩
  const { questions } = await loadQuiz(id, { all: true });
  const shape = new RegExp(`^${id}-\\d{3}$`);
  for (const q of questions) {
    const bad = (text) => errors.push(`${q.id}: ${text}`);
    if (!shape.test(q.id)) bad(`번호는 ${id}-001 모양이어야 함`);
    if (q.certId !== id) bad("certId가 자격증과 다름");
    if (!Number.isInteger(q.day) || q.day < 1 || q.day > 30) bad("day는 1~30");
    if (!subjects.includes(q.subject)) bad(`없는 과목 "${q.subject}"`);
    if (!isText(q.question) || !isText(q.explain)) bad("문제나 해설이 비어 있음");
    if (q.code !== null && !isText(q.code)) bad("code는 글자 또는 null");
    if (!Array.isArray(q.choices) || q.choices.length !== 4 || !q.choices.every(isText) || repeated(q.choices.map((c) => c.trim())).length > 0) bad("보기는 서로 다른 4개여야 함");
    if (![1, 2, 3, 4].includes(q.answer)) bad("answer는 1~4");
    if (!["확인 중", "확인 완료"].includes(q.status)) bad(`status는 "확인 중" 또는 "확인 완료"`);
  }
  repeated(questions.map((q) => q.id)).forEach((v) => errors.push(`${v}: 같은 번호가 또 있음`));
  repeated(questions.map((q) => `${q.question} ${q.code ?? ""}`.replace(/\s+/g, " ").trim())).forEach((v) => errors.push(`${id}: 같은 문제가 또 있음 "${v.slice(0, 30)}"`));

  // 4. 하루 3문제인지. 버린 문제는 "확인 중"으로 남기고 새 번호로 채우므로 4개 이상일 수도 있음
  const done = questions.filter((q) => q.status === "확인 완료");
  const shownOn = (day) => done.filter((q) => q.day === day).length;
  let ready = 0;
  while (ready < 30 && shownOn(ready + 1) === 3) ready += 1;
  if (readyDays !== ready) errors.push(`${id}: readyDays는 ${ready}이어야 함 (지금 ${readyDays})`);
  const lastDay = Math.max(0, ...questions.map((q) => q.day));
  for (let day = 1; day <= lastDay; day += 1) {
    const count = questions.filter((q) => q.day === day).length;
    const shown = shownOn(day);
    if (count < 3) errors.push(`${id} ${day}일 차: 문제가 ${count}개뿐`);
    if (shown > 0 && day > ready) errors.push(`${id} ${day}일 차: 확인 완료 ${shown}개. 1일 차부터 하루에 꼭 3개씩 이어져야 함`);
  }
  console.log(`${id}: ${questions.length}/90문제, 확인 완료 ${done.length}개, 화면에 낼 수 있는 날 ${ready}/30일`);
  console.log(`  과목별 ${subjects.map((s) => `${s} ${questions.filter((q) => q.subject === s).length}`).join(", ")} | 정답 1~4번 ${[1, 2, 3, 4].map((n) => questions.filter((q) => q.answer === n).length).join("/")}`);
}

const made = QUIZ.filter((q) => q.parts.length > 0).length;
console.log(`자격증 ${QUIZ.length}종 중 ${made}종 만드는 중, 오류 ${errors.length}개`);
errors.forEach((e) => console.log(`  - ${e}`));
process.exit(errors.length > 0 ? 1 : 0);
