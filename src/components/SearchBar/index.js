import {useState} from 'react'
import './index.css'

function SearchBar({onSearch}) {
  const [input, setInput] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    if (input.trim()) {
      onSearch(input.trim())
      setInput('')
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        placeholder="Enter city name"
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button className="search-btn" type="submit">
        Search
      </button>
    </form>
  )
}

export default SearchBar
