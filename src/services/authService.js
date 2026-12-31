import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase'

// All Firebase Authentication calls live in this file.
// Passwords go straight to Firebase and are never saved by this app.

function requireAuth() {
  if (!auth) {
    const error = new Error('Firebase is not configured')
    error.code = 'velora/not-configured'
    throw error
  }
  return auth
}

// Copies only the details that the app shows.
function toUser(firebaseUser) {
  if (!firebaseUser) return null
  return {
    id: firebaseUser.uid,
    name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
    email: firebaseUser.email,
    joinedOn: firebaseUser.metadata.creationTime,
    usesGoogle: firebaseUser.providerData.some((item) => item.providerId === 'google.com'),
  }
}

// Calls onChange now and every time someone logs in or out.
// Firebase remembers the session, so this also runs after a page refresh.
// It returns a function that stops listening.
export function watchUser(onChange) {
  if (!auth) {
    onChange(null)
    return () => {}
  }
  return onAuthStateChanged(auth, (firebaseUser) => onChange(toUser(firebaseUser)))
}

export async function registerWithEmail({ name, email, password }) {
  const result = await createUserWithEmailAndPassword(requireAuth(), email.trim(), password)
  await updateProfile(result.user, { displayName: name.trim() })
  return toUser(result.user)
}

export async function loginWithEmail({ email, password }) {
  const result = await signInWithEmailAndPassword(requireAuth(), email.trim(), password)
  return toUser(result.user)
}

export async function loginWithGoogle() {
  const result = await signInWithPopup(requireAuth(), new GoogleAuthProvider())
  return toUser(result.user)
}

export async function sendResetLink(email) {
  await sendPasswordResetEmail(requireAuth(), email.trim())
}

export async function logout() {
  await signOut(requireAuth())
}
