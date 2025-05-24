import {
  createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile,
} from "firebase/auth";
import {
  getFromLocalStorage,
  setToLocalStorage,
} from "../utils/localStorage";
import { createContext, use, useEffect, useState } from "react";
import auth from "../firebase/firebase.config";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const provider = new GoogleAuthProvider()
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = getAuth().currentUser?.uid;
  console.log(userId);
  const [balance, setBalance] = useState(() => {
    return getFromLocalStorage(`balance_${userId}`, 10000);
  });
  useEffect(() => {
    if (userId) {
      setToLocalStorage(`balance_${userId}`, balance);
    }
  }, [balance, userId]);

  const signUpGoogle = () => {
    return signInWithPopup(auth, provider)
  }
  const signUpWithEmail = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const signInWithEmail = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const forgetPass = (email) => {
    return sendPasswordResetEmail(auth, email).then(() => {
      alert("Send")
    }).catch((error) => {
      console.log(error);
    })
  }
  const updateProfileInfo = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };

  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const info = {
    signUpGoogle,
    signUpWithEmail,
    signInWithEmail,
    updateProfileInfo,
    forgetPass,
    logOut,
    user,
    setUser,
    loading,
    setLoading,
    balance,
    setBalance
  };

  return <AuthContext value={info}>{children}</AuthContext>;
};

export default AuthProvider;
