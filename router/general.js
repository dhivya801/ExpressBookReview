const axios = require('axios');

const BASE_URL = 'http://localhost:3000/books';

// Task 10.1: Get all books using Async Callback
const getAllBooksCallback = async (callback) => {
  try {
    const response = await axios.get(`${BASE_URL}`);
    callback(null, response.data);
  } catch (error) {
    callback(error, null);
  }
};

// Task 10.2: Search by ISBN using Promises
const getBookByISBN = (isbn) => {
  return axios
    .get(`${BASE_URL}/isbn/${isbn}`)
    .then(response => response.data)
    .catch(error => {
      throw error;
    });
};

// Task 10.3: Search by Author using Async/Await
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Task 10.4: Search by Title using Async/Await
const getBooksByTitle = async (title) => {
  try {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllBooksCallback,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
};
