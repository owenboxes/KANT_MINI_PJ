import PickerBox from "./PickerBox.jsx";
import { certImage } from "../../lib/certImages.js";
import { shortDate } from "../../lib/date.js";
import { ddayText } from "../../lib/quiz.js";

// "자격증 바꾸기": 시험이 30일 안으로 남은 자격증 중에서 고릅니다. 한 번에 3개씩 보여요.
export default function CertPicker({ list, certId, onPick }) {
  return (
    <PickerBox id="practice-certs" title="어떤 자격증 문제를 풀까요?" hint="시험이 30일 이하로 남은 것만 나와요" items={list} perPage={3}
      startAt={list.findIndex((item) => item.cert.id === certId)} className="is-certs">
      {({ cert, exam }) => (
        <button key={cert.id} type="button" className="practice-cert" aria-pressed={cert.id === certId} onClick={() => onPick(cert.id)}>
          <img src={certImage(cert)} alt="" width="40" height="40" />
          <span><strong>{cert.name}</strong>하루 3문제 · {ddayText({ dday: exam.dday })} ({shortDate(exam.examStart)}{exam.unsure ? ", 날짜 확인 중" : ""})</span>
        </button>
      )}
    </PickerBox>
  );
}
