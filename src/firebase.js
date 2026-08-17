import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
 
// TODO: replace with your actual Firebase project config
// Firebase Console -> Project Settings -> General -> Your apps -> Web app
const firebaseConfig = {
  apiKey: 'AIzaSyCtoYeCbg3VBOBVVfrXk-TyHXXoPnOYZ_c',
  authDomain: 'antho-game-website.firebaseapp.com',
  projectId: 'antho-game-website',
  storageBucket: 'antho-game-website.firebasestorage.app',
  messagingSenderId: '670666244046',
  appId: '1:670666244046:web:e3cd41acba74644b84f59f',
}
 
const app = initializeApp(firebaseConfig)
 
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()