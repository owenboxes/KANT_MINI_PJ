// index 선택 버튼 묶음: 신분·관심 분야·학력이 같이 씁니다.
export default function OptionGroup({ options, multi = false, isSelected, onChoose }) {
  return (
    <div className="options">
      {options.map((label) => {
        const selected = isSelected(label);
        return (
          <button
            key={label}
            type="button"
            className={`option ${selected ? "on" : ""}${multi ? " is-multi" : ""}`}
            aria-pressed={selected}
            onClick={() => onChoose(label)}
          >
            {multi && <span className="opt-box" aria-hidden="true">{selected ? "✓" : ""}</span>}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
