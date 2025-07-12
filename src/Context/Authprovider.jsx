import React, { useEffect, useState } from 'react';
import app from '../Components/Firebase/Firebase.config';
import { Authcontext } from './Authcontext';

import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut,  } from "firebase/auth";
import axios from 'axios';

const Authprovider = ({ children }) => {
const auth = getAuth(app);
 const provide =new GoogleAuthProvider();
const [user,setUser]=useState(null);
const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);



const createNewUser=(email,password)=>{
 return createUserWithEmailAndPassword(auth,email,password)
}

const logIn=(email,password)=>{
    return signInWithEmailAndPassword(auth , email ,password)
}

const logOut=()=>{
return signOut(auth)
}

const googleLogin=()=>{
  return signInWithPopup(auth,provide)

}

useEffect(()=>{
    const unSubscribe=onAuthStateChanged(auth,currentUser  =>{
    console.log('current user', currentUser);
     setLoading(false);
  
    if (currentUser) {
        setUser(currentUser,{
          name: currentUser.displayName,
          email: currentUser.email,
        });
          axios
          .get(`https://your-backend-url.com/users/${currentUser.email}`)
          .then((res) => {
            setRole(res.data.role); // assuming response = { role: 'admin' }
          })
          .catch((err) => {
            console.log('Error fetching role:', err);
            setRole(null); // fallback in case of error
          })
          .finally(() => {
            setLoading(false); // loading ends after role check
          });
      } else {
        setUser(null);
        setRole(null);
        setLoading(false);
      }
    })
    
    return ()=>{
      unSubscribe()
    }
  },[]);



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


  };
  
  return <Authcontext value={authData}>{children}</Authcontext>;
};


export default Authprovider;