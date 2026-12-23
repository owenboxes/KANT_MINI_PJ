// 화면에서 로그인 상태와 내 기록을 쓰는 훅. 값이 바뀌면 화면이 자동으로 다시 그려집니다.
// 담당: 1번(로그인)
//
// 쓰는 법
//   const { status, user, ownedCerts } = useUser();
//   if (status === "in") …            // 로그인함
//   addOwnedCert("adsp");             // 바꿀 때는 userStore.js의 함수를 부름
import { useSyncExternalStore } from "react";
import { getState, subscribe } from "./userStore.js";

export default function useUser() {
  return useSyncExternalStore(subscribe, getState);
}
