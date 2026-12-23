// 로고 오프닝 (영성 님 12/23 요청): 서비스 이름과 한 줄 소개. 화면 아무 곳이나 누르면 바로 질문으로 넘어가요.
export default function LogoIntro({ stage, onSkip }) {
  return (
    <button type="button" className={`logo-intro is-${stage}`} onClick={onSkip}>
      {stage === "logo" && (
        <span className="logo-intro-text">
          <strong>DWAI</strong>
          <span>비전공자를 위한 IT 자격증 가이드</span>
        </span>
      )}
      <span className="logo-intro-hint">화면을 누르면 바로 시작해요</span>
    </button>
  );
}
