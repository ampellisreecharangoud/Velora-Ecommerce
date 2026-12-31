import { useEffect, useState } from 'react'

function read(text, fallback, clean) {
  try {
    const saved = JSON.parse(text)
    return saved === null ? fallback : clean(saved)
  } catch {
    return fallback // The saved text was damaged.
  }
}

// Works like useState, but the value is also saved in the browser.
// "clean" removes anything invalid from saved data before it is used.
export function useLocalStorage(key, initialValue, clean) {
  const [value, setValue] = useState(() => {
    try {
      return read(localStorage.getItem(key), initialValue, clean)
    } catch {
      return initialValue // Storage is blocked in this browser.
    }
  })

  // Save the value whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // The value still works for this visit. It just is not remembered.
    }
  }, [key, value])

  // The "storage" event fires when another tab changes the same key.
  // This keeps the cart the same in every open tab.
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === key && event.newValue !== null) {
        setValue((current) => read(event.newValue, current, clean))
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key, clean])

  return [value, setValue]
}
