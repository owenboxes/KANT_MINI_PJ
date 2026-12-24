import { Link } from "react-router-dom";

// 추천 목록 자리에 나오는 안내들 (추천 화면 전용)

// 취득한 자격증이 지금 조건에서 빠졌을 때 목록 위에 보여 주는 한 줄
export function OwnedNote({ count }) {
  return <p className="owned-note">취득한 자격증 {count}개를 빼고 추천했어요 · <Link to="/mypage">마이페이지</Link></p>;
}

// 이름으로 찾은 자격증이 추천 목록에 없을 때 (와이어프레임 2번)
export function SearchNone({ word, total, onClear, onBrowse }) {
  return (
    <section className="empty no-result list-notice" aria-label="검색 결과 없음">
      <div className="character" aria-hidden="true">캐릭터</div>
      <h2 className="empty-title">추천 목록에 ‘{word.trim()}’ 자격증이 없어요</h2>
      <p>내 조건에 맞는 자격증 안에서만 찾았어요. 전체 {total}종에서 다시 찾아볼까요?</p>
      <div className="empty-actions">
        <button type="button" className="btn-sub" onClick={onClear}>검색 지우기</button>
        <button type="button" className="btn" onClick={onBrowse}>전체 자격증에서 찾기</button>
      </div>
    </section>
  );
}

// 취득해서 추천 목록이 비었을 때 (PRD_2차.md "기능 2" 규칙 7)
export function OwnedAll({ hasCheck, onPickFilters, onBrowse }) {
  return (
    <section className="empty no-result list-notice" aria-label="추천 목록 안내">
      <div className="character" aria-hidden="true">캐릭터</div>
      <h2 className="empty-title">{hasCheck ? "바로 볼 수 있는 자격증은 모두 취득했어요" : "이 조건의 자격증을 모두 취득했어요"}</h2>
      <p>{hasCheck ? "아래에서 다음 자격증을 확인해 보세요" : "다른 분야도 둘러볼까요?"}</p>
      <div className="empty-actions">
        <button type="button" className="btn-sub" onClick={onPickFilters}>조건 바꾸기</button>
        <button type="button" className="btn-sub" onClick={onBrowse}>자격증 직접 추가</button>
      </div>
    </section>
  );
}
