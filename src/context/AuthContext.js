// src/context/AuthContext.js

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebaseClient';
import { useRouter } from 'next/navigation'; // <--- Import useRouter

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // <--- Initialize router

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      // The useEffect below will handle the redirect
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  const signOutUser = () => {
    signOut(auth);
    // The useEffect below will handle the redirect
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);

      // --- REDIRECTION LOGIC ---
      if (user) {
        // If user is logged in, redirect them to the home page (dashboard)
        // This prevents a logged-in user from staying on the /signin page
        if (window.location.pathname === '/signin') {
           router.push('/');
        }
      } else {
        // If user is logged out, you might want to redirect them to signin
        // This is optional and depends on your app's structure
      }
      // --- END REDIRECTION LOGIC ---
    });

    return () => unsubscribe();
  }, [router]); // Add router to dependency array

  const value = {
    currentUser,
    loading,
    signInWithGoogle,
    signOutUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};