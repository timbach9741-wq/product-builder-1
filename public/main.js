
// Firebase 앱 설정 (콘솔에서 복사한 설정값을 여기에 넣으세요)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDY3lTNDSXKzo1RibEdNw9Oe1CMvizSdmY",
  authDomain: "product-builder-1.firebaseapp.com",
  projectId: "product-builder-1",
  storageBucket: "product-builder-1.firebasestorage.app",
  messagingSenderId: "1032819793826",
  appId: "1:1032819793826:web:1065009ad71cb3f7e11cfb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// 로그인 버튼 클릭 시 실행
document.getElementById('loginBtn').addEventListener('click', () => {
  signInWithPopup(auth, provider)
    .then((result) => {
      const user = result.user;
      alert(user.displayName + "님, 환영합니다!");
      console.log("User Info:", user);
    }).catch((error) => {
      console.error("Login Error:", error.message);
    });
});

// 로그인 상태 감지 (로그인 된 상태면 버튼 글자 변경)
onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById('loginBtn').innerText = "로그아웃";
    // 유저 이미지를 보여주거나 '분석 시작' 버튼을 활성화할 수 있습니다.
  } else {
    document.getElementById('loginBtn').innerText = "로그인";
  }
});
