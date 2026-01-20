'use client'

import { useState } from 'react'
import BookCard from '@/components/BookCard'
import { searchBooks } from '@/lib/books'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(searchBooks(''))

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value
    setQuery(searchQuery)
    setResults(searchBooks(searchQuery))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Search Books</h1>
          <p className="text-gray-600 text-lg mb-8">
            Find your next favorite read
          </p>
          
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search by title, author, genre, or description..."
              value={query}
              onChange={handleSearch}
              className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none shadow-md"
            />
          </div>
        </div>

        {query && (
          <div className="mb-6 text-center">
            <p className="text-gray-600">
              Found {results.length} {results.length === 1 ? 'book' : 'books'} matching "{query}"
            </p>
          </div>
        )}

        {results.length === 0 && query ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No books found</h2>
            <p className="text-gray-600">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
