import { useState } from 'react'

// Shared behaviour for every form: field values, error messages, and submit.
//   initialValues  the starting value of each field
//   validate       a function that returns the error messages
//   onSubmit       runs only when the form is valid
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Hide the old error as soon as the user starts fixing the field.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault() // Stop the browser from reloading the page.
    const form = event.currentTarget

    const newErrors = validate(values)
    setErrors(newErrors)
    const firstInvalidField = Object.keys(newErrors)[0]
    if (firstInvalidField) {
      form.elements[firstInvalidField].focus()
      return
    }

    setIsSubmitting(true)
    await onSubmit(values)
    setIsSubmitting(false)
  }

  // Everything an input needs: <FormField {...getFieldProps('email')} />
  function getFieldProps(name) {
    return { name, value: values[name], error: errors[name], onChange: handleChange }
  }

  return { values, isSubmitting, handleSubmit, getFieldProps }
}
