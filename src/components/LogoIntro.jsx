import ddajagoWord from "../assets/ddajago-font.svg"; // 태호 12/23 글자 로고
import ddajagoChar from "../assets/ddajago-char-transparent-v2.webp"; // 태호 12/23 대표 캐릭터 (투명 배경)

// 로고 오프닝 (영성 님 12/23 요청): 대표 캐릭터 + ddajago 글자 로고 + 한 줄 소개.
// 화면 아무 곳이나 누르면 바로 질문으로 넘어가요.
export default function LogoIntro({ stage, onSkip }) {
  return (
    <button type="button" className={`logo-intro is-${stage}`} onClick={onSkip} aria-label="ddajago, 비전공자를 위한 IT 자격증 가이드. 누르면 바로 시작해요">
      {stage === "logo" && (
        <span className="logo-intro-text">
          <img className="logo-intro-char" src={ddajagoChar} alt="" />
          <img className="logo-intro-word" src={ddajagoWord} alt="" />
          <span>비전공자를 위한 IT 자격증 가이드</span>
        </span>
      )}
      <span className="logo-intro-hint">화면을 누르면 바로 시작해요</span>
    </button>
  );
}
