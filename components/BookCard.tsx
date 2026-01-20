import Link from 'next/link'
import { Book } from '@/lib/books'

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer group">
        <div className="h-64 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
          <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
            {book.cover}
          </span>
        </div>
        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-800 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-gray-600 text-sm mb-2">{book.author}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">★</span>
              <span className="text-sm text-gray-600">{book.rating}</span>
            </div>
            <span className="text-sm text-gray-500">{book.pages} pages</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {book.genre.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
