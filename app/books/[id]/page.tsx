'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getBookById } from '@/lib/books'

export default function BookDetailPage() {
  const params = useParams()
  const book = getBookById(params.id as string)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (book) {
      const savedIds = JSON.parse(localStorage.getItem('savedBooks') || '[]')
      setIsSaved(savedIds.includes(book.id))
    }
  }, [book])

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Book not found</h2>
          <Link href="/books" className="text-primary-600 hover:underline">
            Go back to Books
          </Link>
        </div>
      </div>
    )
  }

  const toggleSave = () => {
    const savedIds = JSON.parse(localStorage.getItem('savedBooks') || '[]')
    if (isSaved) {
      const updatedIds = savedIds.filter((id: string) => id !== book.id)
      localStorage.setItem('savedBooks', JSON.stringify(updatedIds))
    } else {
      savedIds.push(book.id)
      localStorage.setItem('savedBooks', JSON.stringify(savedIds))
    }
    setIsSaved(!isSaved)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/books"
          className="inline-flex items-center text-primary-600 hover:text-primary-800 mb-6"
        >
          ← Back to Books
        </Link>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center p-12">
              <span className="text-9xl">{book.cover}</span>
            </div>
            <div className="md:w-2/3 p-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{book.title}</h1>
              <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-500 text-xl">★</span>
                  <span className="text-lg font-semibold">{book.rating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">{book.pages} pages</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">Published {book.publishedYear}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {book.genre.map((genre) => (
                  <span
                    key={genre}
                    className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <p className="text-gray-700 mb-8 leading-relaxed">{book.description}</p>

              <div className="flex space-x-4">
                <Link
                  href={`/books/${book.id}/read`}
                  className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
                >
                  Start Reading
                </Link>
                <button
                  onClick={toggleSave}
                  className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                    isSaved
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {isSaved ? '✓ Saved to Library' : '+ Add to Library'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
