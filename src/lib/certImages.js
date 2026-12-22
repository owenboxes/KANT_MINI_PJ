// 자격증 3D 아이콘 (12/22 팀 공유 이미지). 데이터에 imageUrl이 없을 때 대신 보여 줘요.
import programming from "../assets/certs/programming.webp";
import webdesign from "../assets/certs/webdesign.webp";
import sqld from "../assets/certs/sqld.webp";
import adsp from "../assets/certs/adsp.webp";
import linux2 from "../assets/certs/linux2.webp";
import network2 from "../assets/certs/network2.webp";

const IMAGES = { programming, webdesign, sqld, adsp, linux2, network2 };

export function certImage(cert) {
  return (cert && (cert.imageUrl || IMAGES[cert.id])) || null;
}
