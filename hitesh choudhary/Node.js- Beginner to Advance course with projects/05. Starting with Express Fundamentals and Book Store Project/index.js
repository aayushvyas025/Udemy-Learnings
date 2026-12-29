const express = require("express");

/**
 * Here we creates an `Express application`. The express() function is a top-level function exported by the express module.
 */
const app = express();
const port = 8000;

/**
 * ? API Routes
 * Create GET Request with app.get() method
 *  ROUTE: '/' --> Home Route
 *
 */
app.get("/", (req, res) => {
  // default express always send the status code of 200 : OK but we can send with the help of status() method of express
  res.status(200).end("Home Route");
});

/**
 * ROUTE: '/contacts'
 */

app.get("/contact", (req, res) => {
  res.status(200).end("Contacts Route");
});

/**
 * CREATE POST Request with
 */

app.post("/tweets", (req, res) => {
  res.status(201).end("Tweet created successfully");
});

/**
 * Server listening
 */
app.listen(port, () =>
  console.log(`Server is up and running on port: http://localhost:${port}`),
);
