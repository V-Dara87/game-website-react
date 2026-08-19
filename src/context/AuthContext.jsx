import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db, googleProvider } from '../firebase'

const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [role, setRole] = useState(null) // "admin" | "subscriber" | null
  const [loading, setLoading] = useState(true)

  // Creates the users/{uid} doc the first time someone signs in.
  // We force a token refresh first — right after sign-up/sign-in, the
  // Firestore SDK can briefly send requests before the new auth token
  // has propagated, which Firestore rules see as request.auth == null
  // and reject with "Missing or insufficient permissions".
  async function ensureUserDoc(user) {
    await user.getIdToken(true)

    const userRef = doc(db, 'users', user.uid)
    const snap = await getDoc(userRef)

    if (!snap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0],
        role: 'subscriber',
        createdAt: serverTimestamp(),
      })
      return 'subscriber'
    }

    return snap.data().role || 'subscriber'
  }

  async function signUpWithEmail(email, password, displayName) {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) {
      await updateProfile(cred.user, { displayName })
    }
    const userRole = await ensureUserDoc(cred.user)
    setRole(userRole)
    return cred.user
  }

  async function logInWithEmail(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    const userRole = await ensureUserDoc(cred.user)
    setRole(userRole)
    return cred.user
  }

  async function logInWithGoogle() {
    const cred = await signInWithPopup(auth, googleProvider)
    const userRole = await ensureUserDoc(cred.user)
    setRole(userRole)
    return cred.user
  }

  function logOut() {
    return signOut(auth)
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email)
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)
      if (user) {
        const userRef = doc(db, 'users', user.uid)
        const snap = await getDoc(userRef)
        setRole(snap.exists() ? snap.data().role || 'subscriber' : null)
      } else {
        setRole(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const value = {
    currentUser,
    role,
    isAdmin: role === 'admin',
    signUpWithEmail,
    logInWithEmail,
    logInWithGoogle,
    logOut,
    resetPassword,
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}