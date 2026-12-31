// Turns Firebase error codes into messages that people can act on.
const messages = {
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/user-not-found': 'The email or password is incorrect.',
  'auth/wrong-password': 'The email or password is incorrect.',
  'auth/email-already-in-use': 'An account with this email already exists. Log in instead.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'Choose a stronger password with at least 8 characters.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes, then try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/account-exists-with-different-credential':
    'This email is already registered with a password. Log in with your password.',
  'auth/unauthorized-domain':
    'This website address is not allowed yet. Add it in Firebase under Authentication > Settings > Authorized domains.',
  'auth/operation-not-allowed':
    'This sign-in method is turned off. Enable it in Firebase under Authentication > Sign-in method.',
  'auth/configuration-not-found':
    'Authentication is not set up yet. Open Authentication in Firebase and click Get started.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
    'The Firebase API key is wrong. Check the values in your .env file.',
  'auth/internal-error':
    'The sign-in service could not be reached. Check your connection and try again.',
  'velora/not-configured':
    'Sign-in is not set up yet. Add your Firebase keys to the .env file and restart the app.',
}

export function getAuthErrorMessage(error) {
  return messages[error.code] ?? 'Something went wrong. Please try again.'
}

// Closing the Google window is a choice, not an error, so nothing is shown.
export function isCancelledByUser(error) {
  return ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)
}
