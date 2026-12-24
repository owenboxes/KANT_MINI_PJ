// 추천 목록에서 직접 추가한 자격증·뺀 카드를 읽고 바꾸는 훅. 추천 화면(CertsPage)과 홈(HomePage)이 같이 씁니다. 담당: 영성
// - 로그인 전: 직접 추가한 자격증을 이 탭에만 기억 (myCerts.js)
// - 로그인한 동안: 직접 추가한 자격증을 계정에 저장 (userStore.js). 다른 기기에서도 보여요.
// - 뺀 추천 카드(removed)는 로그인해도 이 탭에서만 기억해요.
//
// 쓰는 법
//   const { my, readMy, changeMy } = useMyCerts();
//   my        화면을 그릴 때 쓰는 값 { added, removed, query }
//   readMy()  버튼을 연달아 눌러도 항상 가장 최근 값
//   changeMy(next)  바꾸고 저장
import { useState } from "react";
import { findCert } from "../data/certs.js";
import { readMyCerts, saveMyCerts } from "./myCerts.js";
import { getState, saveAddedCerts } from "./userStore.js";
import useUser from "./useUser.js";

function readMy() {
  const { status, addedCerts } = getState();
  const mine = readMyCerts();
  return status === "in" ? { ...mine, added: addedCerts.filter((id) => findCert(id)) } : mine;
}

export default function useMyCerts() {
  useUser(); // 로그인 상태나 계정의 목록이 바뀌면 다시 그림
  const [, redraw] = useState(0);

  function changeMy(next) {
    if (getState().status === "in") {
      const before = readMy().added;
      saveMyCerts({ ...next, added: readMyCerts().added }); // 이 탭에는 뺀 카드만 기억
      if (before.join() !== next.added.join()) saveAddedCerts(next.added); // 저장에 실패하면 userStore가 원래대로 되돌림
    } else {
      saveMyCerts(next);
    }
    redraw((n) => n + 1);
  }
  return { my: readMy(), readMy, changeMy };
}
