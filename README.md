# BookReader - Digital Library Web App

A beautiful and modern book reading web application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Page** - Featured books and statistics
- 📚 **Books Page** - Browse all available books
- 📖 **Book Details** - View book information and start reading
- 📄 **Reading Page** - Immersive reading experience with:
  - Page navigation
  - Adjustable font size
  - Reading progress indicator
- 💾 **My Library** - Save and manage your favorite books
- 🔍 **Search** - Search books by title, author, genre, or description

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/
├── app/                    # Next.js app directory
│   ├── books/             # Books routes
│   │   ├── [id]/         # Dynamic book detail page
│   │   └── page.tsx      # All books listing
│   ├── library/          # User's saved books
│   ├── search/           # Search functionality
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/           # Reusable components
│   ├── Navbar.tsx       # Navigation bar
│   └── BookCard.tsx     # Book card component
└── lib/                 # Utilities and data
    └── books.ts         # Book data and functions
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Navigation
- Responsive navbar with active route highlighting
- Clean and intuitive navigation between pages

### Book Management
- View all books in a grid layout
- Search functionality with real-time results
- Save books to personal library
- Detailed book information pages

### Reading Experience
- Clean, distraction-free reading interface
- Adjustable font size (14px - 24px)
- Progress tracking
- Page-by-page navigation
- Beautiful typography and spacing

Enjoy reading! 📚
