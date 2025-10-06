// File: src/app/page.js

'use client';

import { useAuth } from "@/context/AuthContext";
import SignInComponent from '@/components/signin'; // Import your sign-in component
import { db } from "@/lib/firebaseClient";
import { collection, addDoc } from "firebase/firestore";

// This is the component for the logged-in user's view
function DashboardContent() {
  const { currentUser, signOutUser } = useAuth();

  async function testFirestore() {
    if (!currentUser) return;
    try {
      const testCol = collection(db, "testCollection");
      await addDoc(testCol, {
        message: `Hello from ${currentUser.displayName}`,
        uid: currentUser.uid,
        createdAt: new Date(),
      });
      console.log("✅ Firestore document created!");
      alert("Successfully added a document to Firestore!");
    } catch (err) {
      console.error("❌ Firestore error:", err);
      alert("Error adding document. Check console.");
    }
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>HeisenHack Dashboard</h1>
      <p style={{ fontSize: '1.2rem' }}>
        Welcome, <strong>{currentUser.displayName}</strong>!
      </p>
      <div style={{ marginTop: '2rem' }}>
        <button onClick={testFirestore} style={{ marginRight: '1rem', padding: '10px 15px' }}>
          Add Doc to Firestore
        </button>
        <button onClick={signOutUser} style={{ padding: '10px 15px' }}>
          Sign Out
        </button>
      </div>
    </main>
  );
}

// This is the main component that decides what to show
export default function HomePage() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Show loading state
  }

  // This is the key: It RENDERS one of two components. It does NOT redirect.
  return currentUser ? <DashboardContent /> : <SignInComponent />;
}