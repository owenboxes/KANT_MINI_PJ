// "+ 자격증 직접 추가" 카드 (12/23 시안 D안: 3D 플러스). 6종을 다 담으면 부르는 쪽에서 숨깁니다.
export default function AddCertCard({ left, onOpen, buttonRef }) {
  return (
    <button ref={buttonRef} type="button" className="add-card" aria-haspopup="dialog" onClick={onOpen}>
      <svg className="plus" width="68" height="68" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
      <linearGradient id="plusFace" x1="0.2" y1="0" x2="0.75" y2="1"><stop offset="0" stopColor="#AA98F6" /><stop offset="0.5" stopColor="#8872E8" /><stop offset="1" stopColor="#7059D4" /></linearGradient>
      <clipPath id="plusClip"><path d="M49 12h2a11 11 0 0 1 11 11v10a5 5 0 0 0 5 5h10a11 11 0 0 1 11 11v2a11 11 0 0 1 -11 11h-10a5 5 0 0 0 -5 5v10a11 11 0 0 1 -11 11h-2a11 11 0 0 1 -11 -11v-10a5 5 0 0 0 -5 -5h-10a11 11 0 0 1 -11 -11v-2a11 11 0 0 1 11 -11h10a5 5 0 0 0 5 -5v-10a11 11 0 0 1 11 -11z" /></clipPath>
      </defs>
      <ellipse cx="50" cy="93" rx="24" ry="5" fill="#4B3AA6" opacity="0.32" style={{ filter: "blur(4px)" }} />
      <path fill="url(#plusFace)" d="M49 12h2a11 11 0 0 1 11 11v10a5 5 0 0 0 5 5h10a11 11 0 0 1 11 11v2a11 11 0 0 1 -11 11h-10a5 5 0 0 0 -5 5v10a11 11 0 0 1 -11 11h-2a11 11 0 0 1 -11 -11v-10a5 5 0 0 0 -5 -5h-10a11 11 0 0 1 -11 -11v-2a11 11 0 0 1 11 -11h10a5 5 0 0 0 5 -5v-10a11 11 0 0 1 11 -11z" />
      <g clipPath="url(#plusClip)" fill="none">
      <path transform="translate(-2 -3)" stroke="#4B35AE" strokeWidth="7" opacity="0.6" style={{ filter: "blur(3px)" }} d="M62 67v10a11 11 0 0 1 -11 11h-2a11 11 0 0 1 -11 -11M88 49v2a11 11 0 0 1 -11 11h-10a5 5 0 0 0 -5 5M38 67a5 5 0 0 0 -5 -5h-10a11 11 0 0 1 -11 -11" />
      <path transform="translate(2 3)" stroke="#FFFFFF" strokeWidth="5" opacity="0.6" style={{ filter: "blur(2.5px)" }} d="M38 33v-10a11 11 0 0 1 11 -11h2a11 11 0 0 1 11 11M12 51v-2a11 11 0 0 1 11 -11h10a5 5 0 0 0 5 -5M62 33a5 5 0 0 0 5 5h10a11 11 0 0 1 11 11" />
      </g>
      </svg>
      <span className="add-title">자격증 직접 추가</span>
      <span className="add-left">{left}개 더 담을 수 있어요</span>
    </button>
  );
}
