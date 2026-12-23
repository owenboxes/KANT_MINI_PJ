// 자격증 3D 아이콘 (12/22 팀 공유 이미지). 데이터에 imageUrl이 없을 때 대신 보여 줘요.
import programming from "../assets/certs/programming.webp";
import webdesign from "../assets/certs/webdesign.webp";
import sqld from "../assets/certs/sqld.webp";
import adsp from "../assets/certs/adsp.webp";
import linux2 from "../assets/certs/linux2.webp";
import network2 from "../assets/certs/network2.webp";

const IMAGES = { programming, webdesign, sqld, adsp, linux2, network2 };

// 전용 사진이 없는 자격증: 분야(category)의 대표 사진을 써요. 새 자격증도 분야만 적으면 자동으로 들어가요.
// 분야 이름은 lib/filter.js의 FIELDS(필터)와 같아야 해요.
const FIELD_IMAGES = {
  "개발": programming,
  "웹·디자인": webdesign,
  "데이터": adsp,
  "서버·네트워크": linux2
};

// 같은 분야 안에서 더 어울리는 사진이 있는 자격증: 자격증 id → 사진을 빌려 올 id
const SAME_IMAGE = {
  sqlp: "sqld", dasp: "sqld",                                   // SQL·데이터 구조 → 데이터베이스
  network1: "network2", "info-device": "network2",              // 네트워크·통신 → 공유기
  "telecom-craftsman": "network2", "telecom-industrial": "network2", "telecom-engineer": "network2"
};

// 고르는 순서: 데이터의 imageUrl → 전용 사진 → 같은 계열 사진 → 분야 대표 사진
export function certImage(cert) {
  if (!cert) return null;
  const field = (cert.category || []).find((c) => FIELD_IMAGES[c]);
  return cert.imageUrl || IMAGES[cert.id] || IMAGES[SAME_IMAGE[cert.id]] || FIELD_IMAGES[field] || null;
}
