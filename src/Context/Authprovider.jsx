import React, { useEffect, useState } from "react";
import app from "../Components/Firebase/Firebase.config";
import { Authcontext } from "./Authcontext";

import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import axios from "axios";

const Authprovider = ({ children }) => {
  const auth = getAuth(app);
  const provide = new GoogleAuthProvider();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);

  const createNewUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, provide);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("current user", currentUser);
      setLoading(false);

      if (currentUser) {
        setUser(currentUser, {
          name: currentUser.displayName,
          email: currentUser.email,
        });
        axios
          .get(`http://localhost:3000/users/role/${currentUser.email}`) // 👈 updated API path
          .then((res) => {
            setRole(res.data.role); // res = { role: "admin" }
          })
          .catch((err) => {
            console.error("Error fetching role:", err);
            setRole(null);
          })
          .finally(() => {
            setLoading(false);
          });
      } else {
        setUser(null);
        setRole(null);
        setLoading(false);
      }
    });

    return () => {
      unSubscribe();
    };
  }, []);

  const authData = {
    createNewUser,
    logIn,
    logOut,
    user,
    googleLogin,
    setUser,
    loading,
    role,
    setRole,
    setLoading
  };

  return <Authcontext value={authData}>{children}</Authcontext>;
};

export default Authprovider;
