
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAGC9iyiVUsY7hOOCtRsDoPja0vas09Yjs",
  authDomain: "financial-app-authentication.firebaseapp.com",
  projectId: "financial-app-authentication",
  storageBucket: "financial-app-authentication.firebasestorage.app",
  messagingSenderId: "1067480455469",
  appId: "1:1067480455469:web:253d5b95976dc6b7275ba4"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
