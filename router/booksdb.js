const express = require('express');
const { authenticateJWT } = require('./auth_users');

const router = express.Router();

// Sample books database
const books = {
  "1": {
    author: 'Chinua Achebe',
    title: 'Things Fall Apart',
    reviews: {
      'jane': 'A powerful novel that explores the clash of cultures.'
    }
  },
  "2": {
    author: 'Hans Christian Andersen',
    title: 'Fairy tales',
    reviews: {}
  },
  "3": {
    author: 'William Shakespeare',
    title: 'Hamlet',
    reviews: {
      'john': 'A timeless tragedy with unforgettable lines.'
    }
  },
  "4": {
    author: 'Jane Austen',
    title: 'Pride and Prejudice',
    reviews: {}
  }
};

// Task 1: Retrieve all books
router.get('/', (req, res) => {
  res.json({ books });
});

// Task 2: Retrieve book details based on ISBN
router.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json({ isbn, ...book });
});

// Task 3: Retrieve books based on Author
router.get('/author/:author', (req, res) => {
  const authorQuery = req.params.author.toLowerCase();
  const filtered = Object.entries(books)
    .filter(([isbn, book]) => book.author.toLowerCase().includes(authorQuery))
    .map(([isbn, book]) => ({ isbn, ...book }));

  if (filtered.length === 0) {
    return res.status(404).json({ message: 'No books found for the given author' });
  }

  res.json({ books: filtered });
});

// Task 4: Retrieve books based on Title
router.get('/title/:title', (req, res) => {
  const titleQuery = req.params.title.toLowerCase();
  const filtered = Object.entries(books)
    .filter(([isbn, book]) => book.title.toLowerCase().includes(titleQuery))
    .map(([isbn, book]) => ({ isbn, ...book }));

  if (filtered.length === 0) {
    return res.status(404).json({ message: 'No books found for the given title' });
  }

  res.json({ books: filtered });
});

// Task 5: Retrieve book reviews
router.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json({ isbn, reviews: book.reviews });
});

// Task 8: Add or modify a book review for authenticated users
router.put('/review/:isbn', authenticateJWT, (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  const username = req.user.username;
  const { review } = req.body;

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  if (!review || typeof review !== 'string') {
    return res.status(400).json({ message: 'Review content is required' });
  }

  book.reviews[username] = review;
  return res.json({ message: 'Review added/updated successfully', isbn, reviews: book.reviews });
});

// Task 9: Delete a book review for authenticated users
router.delete('/review/:isbn', authenticateJWT, (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  const username = req.user.username;

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  if (!book.reviews[username]) {
    return res.status(404).json({ message: 'Review by this user not found' });
  }

  delete book.reviews[username];
  return res.json({ message: 'Review deleted successfully', isbn, reviews: book.reviews });
});

module.exports = router;
module.exports.books = books;
