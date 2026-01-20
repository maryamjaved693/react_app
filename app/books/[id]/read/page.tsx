'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getBookById } from '@/lib/books'

export default function ReadPage() {
  const params = useParams()
  const router = useRouter()
  const book = getBookById(params.id as string)
  const [currentPage, setCurrentPage] = useState(0)
  const [fontSize, setFontSize] = useState(18)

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

  const totalPages = book.content.length
  const progress = ((currentPage + 1) / totalPages) * 100

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
      window.scrollTo(0, 0)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link
              href={`/books/${book.id}`}
              className="text-primary-600 hover:text-primary-800 font-medium"
            >
              ← Back to Book
            </Link>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                aria-label="Decrease font size"
              >
                A-
              </button>
              <span className="text-sm text-gray-600">{fontSize}px</span>
              <button
                onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                aria-label="Increase font size"
              >
                A+
              </button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center text-sm text-gray-600 mt-2">
            Page {currentPage + 1} of {totalPages}
          </div>
        </div>
      </div>

      {/* Reading Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 min-h-[60vh]">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {book.title} - Chapter {currentPage + 1}
          </h2>
          <div
            className="prose max-w-none text-gray-700 leading-relaxed"
            style={{ fontSize: `${fontSize}px` }}
          >
            <p className="whitespace-pre-line">{book.content[currentPage]}</p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              currentPage === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            Previous Page
          </button>
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages - 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              currentPage === totalPages - 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            Next Page
          </button>
        </div>
      </div>
    </div>
  )
}
