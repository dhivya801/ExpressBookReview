const {
  getAllBooksCallback,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
} = require('./router/general');

// Run this script after starting the server with `npm start`.

// 1. Async callback example for all books
getAllBooksCallback((error, data) => {
  if (error) {
    console.error('Callback error:', error.message || error);
  } else {
    console.log('All books via callback:');
    console.log(JSON.stringify(data, null, 2));
  }
});

// 2. Promises example for ISBN search
getBookByISBN('1')
  .then(data => {
    console.log('\nBook by ISBN via promises:');
    console.log(JSON.stringify(data, null, 2));
  })
  .catch(error => {
    console.error('Promise error:', error.message || error);
  });

// 3. Async/Await example for author search
(async () => {
  try {
    const authorData = await getBooksByAuthor('Chinua Achebe');
    console.log('\nBooks by author via async/await:');
    console.log(JSON.stringify(authorData, null, 2));
  } catch (error) {
    console.error('Async/await author error:', error.message || error);
  }
})();

// 4. Async/Await example for title search
(async () => {
  try {
    const titleData = await getBooksByTitle('Hamlet');
    console.log('\nBooks by title via async/await:');
    console.log(JSON.stringify(titleData, null, 2));
  } catch (error) {
    console.error('Async/await title error:', error.message || error);
  }
})();
