# IBM Express Book Review Final Project

This project is a complete IBM Skills Network assignment implementation for the Express Book Reviews API. It uses Node.js, Express.js, JWT authentication, Axios, and REST API design principles.

## Project Structure

```
expressBookReviews/
│
├── index.js
├── package.json
├── router/
│   ├── auth_users.js
│   ├── general.js
│   └── booksdb.js
└── README.md
```

## Installation

1. Navigate to the project folder:

```bash
cd c:\Users\dhivy\OneDrive\Desktop\task\expressBookReviews
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

The API runs on `http://localhost:3000`.

## API Endpoints

- `GET /books` - Retrieve all books
- `GET /books/isbn/:isbn` - Retrieve book details by ISBN
- `GET /books/author/:author` - Retrieve books by author
- `GET /books/title/:title` - Retrieve books by title
- `GET /books/review/:isbn` - Retrieve reviews for a book
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and receive JWT token
- `PUT /books/review/:isbn` - Add or modify a review (authenticated)
- `DELETE /books/review/:isbn` - Delete a review (authenticated)

## Sample Data

Books database includes sample entries such as:

- ISBN `1`: Things Fall Apart by Chinua Achebe
- ISBN `2`: Fairy tales by Hans Christian Andersen
- ISBN `3`: Hamlet by William Shakespeare
- ISBN `4`: Pride and Prejudice by Jane Austen

## Task 10 Axios Methods

The `router/general.js` file includes:

- `getAllBooksCallback(callback)` - Async callback pattern
- `getBookByISBN(isbn)` - Promises
- `getBooksByAuthor(author)` - Async/Await
- `getBooksByTitle(title)` - Async/Await

## cURL Commands and Sample Outputs

### Task 1: Retrieve all books

```bash
curl http://localhost:3000/books
```

Sample output:

```json
{
  "books": {
    "1": {
      "author": "Chinua Achebe",
      "title": "Things Fall Apart",
      "reviews": {
        "jane": "A powerful novel that explores the clash of cultures."
      }
    },
    "2": {
      "author": "Hans Christian Andersen",
      "title": "Fairy tales",
      "reviews": {}
    },
    "3": {
      "author": "William Shakespeare",
      "title": "Hamlet",
      "reviews": {
        "john": "A timeless tragedy with unforgettable lines."
      }
    },
    "4": {
      "author": "Jane Austen",
      "title": "Pride and Prejudice",
      "reviews": {}
    }
  }
}
```

### Task 2: Retrieve book details based on ISBN

```bash
curl http://localhost:3000/books/isbn/1
```

Sample output:

```json
{
  "isbn": "1",
  "author": "Chinua Achebe",
  "title": "Things Fall Apart",
  "reviews": {
    "jane": "A powerful novel that explores the clash of cultures."
  }
}
```

### Task 3: Retrieve books based on Author

```bash
curl http://localhost:3000/books/author/Chinua%20Achebe
```

Sample output:

```json
{
  "books": [
    {
      "isbn": "1",
      "author": "Chinua Achebe",
      "title": "Things Fall Apart",
      "reviews": {
        "jane": "A powerful novel that explores the clash of cultures."
      }
    }
  ]
}
```

### Task 4: Retrieve books based on Title

```bash
curl http://localhost:3000/books/title/Hamlet
```

Sample output:

```json
{
  "books": [
    {
      "isbn": "3",
      "author": "William Shakespeare",
      "title": "Hamlet",
      "reviews": {
        "john": "A timeless tragedy with unforgettable lines."
      }
    }
  ]
}
```

### Task 5: Retrieve book reviews

```bash
curl http://localhost:3000/books/review/1
```

Sample output:

```json
{
  "isbn": "1",
  "reviews": {
    "jane": "A powerful novel that explores the clash of cultures."
  }
}
```

### Task 6: User registration

```bash
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d '{"username":"alice","password":"password123"}'
```

Sample output:

```json
{
  "message": "User registered successfully"
}
```

### Task 7: User login using JWT

```bash
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"username":"alice","password":"password123"}'
```

Sample output:

```json
{
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}
```

### Task 8: Add/Modify Book Review (authenticated)

```bash
curl -X PUT http://localhost:3000/books/review/2 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -d '{"review":"A moving collection of fairy tales."}'
```

Sample output:

```json
{
  "message": "Review added/updated successfully",
  "isbn": "2",
  "reviews": {
    "alice": "A moving collection of fairy tales."
  }
}
```

### Task 9: Delete Book Review (authenticated)

```bash
curl -X DELETE http://localhost:3000/books/review/2 \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

Sample output:

```json
{
  "message": "Review deleted successfully",
  "isbn": "2",
  "reviews": {}
}
```

### Task 10: Axios-based methods in `router/general.js`

#### Get all books using Async Callback

```js
const { getAllBooksCallback } = require('./router/general');
getAllBooksCallback((err, data) => {
  if (err) return console.error(err);
  console.log(data);
});
```

#### Search by ISBN using Promises

```js
const { getBookByISBN } = require('./router/general');
getBookByISBN('1')
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

#### Search by Author using Async/Await

```js
const { getBooksByAuthor } = require('./router/general');

(async () => {
  try {
    const data = await getBooksByAuthor('Chinua Achebe');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
})();
```

#### Search by Title using Async/Await

```js
const { getBooksByTitle } = require('./router/general');

(async () => {
  try {
    const data = await getBooksByTitle('Hamlet');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
})();
```

## Notes

- The project uses CommonJS syntax (`require` / `module.exports`).
- JWT tokens expire after 1 hour.
- This repository is ready for IBM peer-review with full task coverage.

## Additional Files

- `.gitignore` - ignores `node_modules`, `.env`, `package-lock.json`, and `.DS_Store`.
- `sampleTests.js` - sample Node.js script to exercise the Axios methods in `router/general.js`.

## Sample Test Script

1. Start the server:

```bash
npm start
```

2. In another terminal, run:

```bash
npm test
```

This script demonstrates:
- Async callback for retrieving all books
- Promises for searching by ISBN
- Async/Await for searching by author and title
