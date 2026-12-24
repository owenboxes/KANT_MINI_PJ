// Firebase(구글의 로그인·저장 서비스)와 연결하는 곳. 이 파일은 userStore.js만 부릅니다.
// 담당: 영성. 화면에서는 이 파일 대신 useUser.js와 userStore.js를 쓰세요.
//
// 아래 설정값은 공개돼도 되는 값이에요. 기록은 Firestore 보안 규칙(본인 것만 읽고 쓰기)이 지킵니다. (PRD_2차.md 5️⃣)
// 서비스 계정 키나 "웹 클라이언트 보안 비밀번호"는 비밀 값이라 절대 넣지 않아요.
import { initializeApp } from "firebase/app";
import {
  getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, reauthenticateWithPopup, deleteUser
} from "firebase/auth";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore/lite";

const app = initializeApp({
  apiKey: "AIzaSyDU9NBsAfG54i8jkbR1ErBWIMQK_e24NRw",
  authDomain: "ddajago-9a187.firebaseapp.com",
  projectId: "ddajago-9a187",
  storageBucket: "ddajago-9a187.firebasestorage.app",
  messagingSenderId: "780879941158",
  appId: "1:780879941158:web:2d41d3bba6bca9bf3460e7"
});
const auth = getAuth(app);
auth.languageCode = "ko";
const db = getFirestore(app);

function google() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" }); // 여럿이 쓰는 컴퓨터에서 계정을 고를 수 있게
  return provider;
}

// ───── 로그인 ─────
export const watchAuth = (onUser, onError) => onAuthStateChanged(auth, onUser, onError);
export const signIn = async () => (await signInWithPopup(auth, google())).user;
export const signOutUser = () => signOut(auth);

// 탈퇴: 본인인지 구글 창으로 한 번 더 확인 → 기록 삭제 → 계정 삭제
export async function removeUser() {
  const user = auth.currentUser;
  await reauthenticateWithPopup(user, google());
  for (const part of ["months", "quiz"]) {
    const found = await getDocs(collection(db, "users", user.uid, part));
    await Promise.all(found.docs.map((d) => deleteDoc(d.ref)));
  }
  await deleteDoc(doc(db, "users", user.uid));
  await deleteUser(user);
}

// ───── 저장 ───── path 예: ["users", uid] 또는 ["users", uid, "months", "2026-12"]
export async function readDoc(path) {
  const found = await getDoc(doc(db, ...path));
  return found.exists() ? found.data() : null;
}
export const createProfile = (uid, profile) => setDoc(doc(db, "users", uid), { ...profile, createdAt: serverTimestamp() });
// 적은 칸만 바꾸고 나머지는 그대로 둠
export const patchDoc = (path, value) => setDoc(doc(db, ...path), value, { merge: true });
