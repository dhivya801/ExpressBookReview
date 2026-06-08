const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// In-memory users list for registration/login
const users = [];

// JWT secret used for signing and verifying tokens
const JWT_SECRET = 'IBMSkillsNetworkSecretKey12345';

// Helper function to validate request payloads
const isValid = (username, password) => {
  return (
    typeof username === 'string' && username.trim().length > 0 &&
    typeof password === 'string' && password.trim().length > 0
  );
};

// Authenticate registered user credentials
const authenticatedUser = (username, password) => {
  return users.some(user => user.username === username && user.password === password);
};

// Middleware to protect routes using JWT
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization header missing or malformed' });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Task 6: Register new users
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!isValid(username, password)) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const userExists = users.some(user => user.username === username);
  if (userExists) {
    return res.status(409).json({ message: 'User already exists' });
  }

  users.push({ username, password });
  return res.status(201).json({ message: 'User registered successfully' });
});

// Task 7: Login users and issue JWT
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!isValid(username, password)) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  return res.json({ message: 'Login successful', token });
});

module.exports = router;
module.exports.authenticateJWT = authenticateJWT;
module.exports.users = users;
module.exports.JWT_SECRET = JWT_SECRET;
