import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'

// Vite reads these values from the .env file (see .env.example).
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Without keys the shop still works. Only signing in is unavailable.
export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean)

export const auth = isFirebaseConfigured ? getAuth(initializeApp(firebaseConfig)) : null

// Lets developers test signing in without a real Firebase project.
if (auth && import.meta.env.VITE_USE_AUTH_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
}
