export interface Book {
  id: string
  title: string
  author: string
  description: string
  cover: string
  genre: string[]
  pages: number
  rating: number
  publishedYear: number
  content: string[]
}

export const books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A classic American novel about the Jazz Age and the pursuit of the American Dream.',
    cover: '📚',
    genre: ['Fiction', 'Classic', 'Drama'],
    pages: 180,
    rating: 4.5,
    publishedYear: 1925,
    content: [
      'Chapter 1: In my younger and more vulnerable years my father gave me some advice that I\'ve been turning over in my mind ever since.',
      '"Whenever you feel like criticizing any one," he told me, "just remember that all the people in this world haven\'t had the advantages that you\'ve had."',
      'He didn\'t say any more, but we\'ve always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that. In consequence, I\'m inclined to reserve all judgments, a habit that has opened up many curious natures to me and also made me the victim of not a few veteran bores.',
      'The abnormal mind is quick to detect and attach itself to this quality when it appears in a normal person, and so it came about that in college I was unjustly accused of being a politician, because I was privy to the secret griefs of wild, unknown men.',
      'Most of the big shore places were closed now and there were hardly any lights except the shadowy, moving glow of a ferryboat across the Sound. And as the moon rose higher the inessential houses began to melt away until gradually I became aware of the old island here that flowered once for Dutch sailors\' eyes—a fresh, green breast of the new world.',
    ],
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    description: 'A gripping tale of racial injustice and childhood innocence in the American South.',
    cover: '🦅',
    genre: ['Fiction', 'Classic', 'Drama'],
    pages: 281,
    rating: 4.8,
    publishedYear: 1960,
    content: [
      'Chapter 1: When he was nearly thirteen, my brother Jem got his arm badly broken at the elbow.',
      'When it healed, and Jem\'s fears of never being able to play football were assuaged, he was seldom self-conscious about his injury. His left arm was somewhat shorter than his right; when he stood or walked, the back of his hand was at right angles to his body, his thumb parallel to his thigh.',
      'He couldn\'t have cared less, so long as he could pass and punt. When enough years had gone by to enable us to look back on them, we sometimes discussed the events leading to his accident.',
      'I maintain that the Ewells started it all, but Jem, who was four years my senior, said it started long before that. He said it began the summer Dill came to us, when Dill first gave us the idea of making Boo Radley come out.',
    ],
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    description: 'A dystopian social science fiction novel about totalitarianism and surveillance.',
    cover: '📖',
    genre: ['Fiction', 'Science Fiction', 'Dystopian'],
    pages: 328,
    rating: 4.7,
    publishedYear: 1949,
    content: [
      'Chapter 1: It was a bright cold day in April, and the clocks were striking thirteen.',
      'Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.',
      'The hallway smelt of boiled cabbage and old rag mats. At one end of it a coloured poster, too large for indoor display, had been tacked to the wall. It depicted simply an enormous face, more than a metre wide: the face of a man of about forty-five, with a heavy black moustache and ruggedly handsome features.',
      'Winston kept his back turned to the telescreen. It was safer; though, as he well knew, even a back can be revealing. A kilometre away the Ministry of Truth, his place of work, towered vast and white above the grimy landscape.',
    ],
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    description: 'A romantic novel of manners about Elizabeth Bennet and Mr. Darcy.',
    cover: '💐',
    genre: ['Fiction', 'Classic', 'Romance'],
    pages: 432,
    rating: 4.6,
    publishedYear: 1813,
    content: [
      'Chapter 1: It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
      'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
      '"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"',
      'Mr. Bennet replied that he had not.',
      '"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."',
    ],
  },
  {
    id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    description: 'A controversial coming-of-age story about teenage rebellion and alienation.',
    cover: '🎩',
    genre: ['Fiction', 'Classic', 'Coming of Age'],
    pages: 234,
    rating: 4.3,
    publishedYear: 1951,
    content: [
      'Chapter 1: If you really want to hear about it, the first thing you\'ll probably want to know is where I was born, and what my lousy childhood was like, and how my parents were occupied and all before they had me, and all that David Copperfield kind of crap, but I don\'t feel like going into it, if you want to know the truth.',
      'In the first place, that stuff bores me, and in the second place, my parents would have about two hemorrhages apiece if I told anything pretty personal about them. They\'re quite touchy about anything like that, especially my father. They\'re nice and all—I\'m not saying that—but they\'re also touchy as hell.',
      'Besides, I\'m not going to tell you my whole goddam autobiography or anything. I\'ll just tell you about this madman stuff that happened to me around last Christmas just before I got pretty run-down and had to come out here and take it easy.',
    ],
  },
  {
    id: '6',
    title: 'Lord of the Flies',
    author: 'William Golding',
    description: 'A story about a group of British boys stranded on an uninhabited island.',
    cover: '🏝️',
    genre: ['Fiction', 'Classic', 'Adventure'],
    pages: 224,
    rating: 4.2,
    publishedYear: 1954,
    content: [
      'Chapter 1: The boy with fair hair lowered himself down the last few feet of rock and began to pick his way toward the lagoon.',
      'Though he had taken off his school sweater and trailed it now from one hand, his grey shirt stuck to him and his hair was plastered to his forehead. All round him the long scar smashed into the jungle was a bath of heat.',
      'He was clambering heavily among the creepers and broken trunks when a bird, a vision of red and yellow, flashed upwards with a witch-like cry; and this cry was echoed by another.',
      '"Hi!" it said. "Wait a minute!" The undergrowth at the side of the scar was shaken and a multitude of raindrops fell pattering.',
    ],
  },
]

export function getBookById(id: string): Book | undefined {
  return books.find(book => book.id === id)
}

export function searchBooks(query: string): Book[] {
  const lowerQuery = query.toLowerCase()
  return books.filter(
    book =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery) ||
      book.genre.some(g => g.toLowerCase().includes(lowerQuery))
  )
}

export function getBooksByGenre(genre: string): Book[] {
  return books.filter(book => book.genre.includes(genre))
}
