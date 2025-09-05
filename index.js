// Import the express library
const express = require('express');

// Create an Express application
const app = express();

// Define the port to listen on
const port = 3000;

// Set up a route for the root URL ('/')
// This handles GET requests and sends "Hello World!" as the response
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start the server and make it listen for connections on the specified port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
