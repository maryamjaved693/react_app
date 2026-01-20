'use client'

import { useState, useEffect } from 'react'
import BookCard from '@/components/BookCard'
import { books, Book } from '@/lib/books'

export default function LibraryPage() {
  const [savedBooks, setSavedBooks] = useState<Book[]>([])

  useEffect(() => {
    // Get saved book IDs from localStorage
    const savedIds = JSON.parse(localStorage.getItem('savedBooks') || '[]')
    const saved = books.filter(book => savedIds.includes(book.id))
    setSavedBooks(saved)
  }, [])

  const removeFromLibrary = (bookId: string) => {
    const savedIds = JSON.parse(localStorage.getItem('savedBooks') || '[]')
    const updatedIds = savedIds.filter((id: string) => id !== bookId)
    localStorage.setItem('savedBooks', JSON.stringify(updatedIds))
    setSavedBooks(savedBooks.filter(book => book.id !== bookId))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Library</h1>
          <p className="text-gray-600 text-lg">
            Your personal collection of saved books
          </p>
        </div>

        {savedBooks.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your library is empty</h2>
            <p className="text-gray-600 mb-6">
              Start adding books to your library to access them quickly
            </p>
            <a
              href="/books"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Browse Books
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedBooks.map((book) => (
              <div key={book.id} className="relative">
                <BookCard book={book} />
                <button
                  onClick={() => removeFromLibrary(book.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                  aria-label="Remove from library"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
