import { Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

function SearchBar({ onClose }) {
  const [params] = useSearchParams()
  const [text, setText] = useState(params.get('q') ?? '')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const query = text.trim()
    if (!query) return
    navigate(`/shop?q=${encodeURIComponent(query)}`)
    onClose()
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
      className="mx-auto flex max-w-3xl"
    >
      <input
        type="search"
        autoFocus
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label="Search products"
        placeholder="Try “saree”, “black shoes”, or “kids hoodie”"
        className="field min-w-0 flex-1 border-r-0"
      />
      <button type="submit" className="btn btn-primary shrink-0">
        <Search size={18} aria-hidden="true" />
        Search
      </button>
    </form>
  )
}

export default SearchBar
