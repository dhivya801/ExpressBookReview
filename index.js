const express = require('express');
const authRouter = require('./router/auth_users');
const booksRouter = require('./router/booksdb');

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Mount routers for auth and books routes
app.use('/auth', authRouter);
app.use('/books', booksRouter);

// Root endpoint for quick health check
app.get('/', (req, res) => {
  res.send('Welcome to the IBM Express Book Review API');
});

// Handle undefined routes with 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
