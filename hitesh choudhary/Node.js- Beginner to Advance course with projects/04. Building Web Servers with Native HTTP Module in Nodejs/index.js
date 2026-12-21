// const mainServer = require("./topics/05. Building a Custom Server with Nodejs - Hands on Coding Session/program")

// mainServer.listen(8000, () => {
//   console.log(`Your server is up and listen on port: http://localhost:${8000}`);
// });

//! Usually we use PORT 8000 for development

const mainServer = require("./topics/06. Challenge - Build a Custom Task with Native HTTP Server in Nodejs/program");

mainServer.listen(8000, () => {
  console.log(`Your server is up and listen on port: http://localhost:${8000}`);
});
