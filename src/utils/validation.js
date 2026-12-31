// Each function returns an object with one message per invalid field.
// An empty object means that the whole form is valid.

const EMAIL_PATTERN =
  /^[a-z0-9_%+'-]+(\.[a-z0-9_%+'-]+)*@([a-z0-9-]+\.)+[a-z]{2,}$/i
const NAME_PATTERN = /^[\p{L}\p{M}\s.'’-]+$/u

function checkName(name) {
  if (!name.trim()) return 'Enter your full name.'
  if (name.trim().length < 2) return 'The name must be at least 2 characters long.'
  if (!NAME_PATTERN.test(name)) return 'Use letters only in the name.'
}

function checkEmail(email) {
  if (!email.trim()) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Enter a valid email address, like name@example.com.'
  }
}

// Removes fields without a message, so an empty object means "valid".
function keepErrors(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

export function validateLogin({ email, password }) {
  return keepErrors({
    email: checkEmail(email),
    password: password ? undefined : 'Enter your password.',
  })
}

export function validateRegistration({ name, email, password, confirmPassword }) {
  let passwordError
  if (!password) passwordError = 'Create a password.'
  else if (password.length < 8) passwordError = 'Use at least 8 characters.'
  else if (!/[a-z]/i.test(password) || !/\d/.test(password)) {
    passwordError = 'Use at least one letter and one number.'
  }

  let confirmError
  if (!confirmPassword) confirmError = 'Enter the password again.'
  else if (confirmPassword !== password) confirmError = 'The passwords do not match.'

  return keepErrors({
    name: checkName(name),
    email: checkEmail(email),
    password: passwordError,
    confirmPassword: confirmError,
  })
}

export function validateResetEmail({ email }) {
  return keepErrors({ email: checkEmail(email) })
}

export function validateCheckout({ name, mobile, address, city, state, pinCode }) {
  let mobileError
  if (!mobile.trim()) mobileError = 'Enter your mobile number.'
  else if (!/^[6-9]\d{9}$/.test(mobile.replace(/\s/g, ''))) {
    mobileError = 'Enter a 10-digit Indian mobile number.'
  }

  let addressError
  if (!address.trim()) addressError = 'Enter your delivery address.'
  else if (address.trim().length < 10) {
    addressError = 'Add more detail, such as house number and street.'
  }

  let pinCodeError
  if (!pinCode.trim()) pinCodeError = 'Enter your PIN code.'
  else if (!/^[1-9]\d{5}$/.test(pinCode.trim())) pinCodeError = 'Enter a 6-digit PIN code.'

  let cityError
  if (!city.trim()) cityError = 'Enter your city.'
  else if (!NAME_PATTERN.test(city)) cityError = 'Use letters only in the city name.'

  return keepErrors({
    name: checkName(name),
    mobile: mobileError,
    address: addressError,
    city: cityError,
    state: state ? undefined : 'Choose your state.',
    pinCode: pinCodeError,
  })
}
