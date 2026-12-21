/**
 * * Challenge - Build a Custom Task with Native HTTP Server in Nodejs
 */

const http = require("node:http");
const fs = require("node:fs");
const { Buffer } = require("node:buffer");

const tweets = new Array();

/**
 * ! In native Node.js (node:http), req.body does not exist out of the box because the incoming request (req) is a Readable Stream; you must listen to its data chunks, combine them, and parse the result manually.
 */


const parsedRequestBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = "";
    let tooLarge = false;

    req.on("data", (chunk) => {
      if (tooLarge) return;

      body += chunk.toString();

      if (Buffer.byteLength(body) > 1024 * 1024) {
        tooLarge = true;
      }
    });

    req.on("end", () => {
      if (tooLarge) {
        return reject(new Error("Request body too large"));
      }

      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        console.error("JSON parsing error:", error.message);
        reject(new Error("Invalid JSON"));
      }
    });

    req.on("error", reject);
  });
};



function requestLogger(reqName) {
  const userLog = `User requested this service ${reqName} at: ${Date.now().toLocaleString()}`;
  console.log(
    `User requested this service ${reqName} at: ${Date.now().toLocaleString()}`,
  );
  fs.appendFileSync("./log.txt", userLog.trim() + "\n");
}

const getTweets = async (req, res) => {
  requestLogger("GET Tweets");
  try {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        success: true,
        message: "tweets retrieve successfully from database",
        tweets,
      }),
    );
  } catch (error) {
    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    return res.end(
      JSON.stringify({
        success: false,
        message: "Internal Server Error",
      }),
    );
  }
};

// post tweets
const postTweets = async (req, res) => {
  requestLogger("POST Tweets");
  try {
    const { tweet } = await parsedRequestBody(req);
    if (typeof tweet !== "string" || !tweet.trim()) {
      res.writeHead(400, {
        "Content-Type": "application/json",
      });
      return res.end(
        JSON.stringify({ success: false, message: "User tweet required" }),
      );
    }

    const userTweet = { id: Date.now(), tweet: tweet.trim() };
    tweets.push(userTweet);
    res.writeHead(201, {
      "Content-Type": "application/json",
    });
    return res.end(
      JSON.stringify({
        success: true,
        message: "Tweet create successful",
        userTweet,
      }),
    );
  } catch (error) {
    console.error(`Error, while creating tweets: ${error.message}`);
    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    return res.end(
      JSON.stringify({
        success: false,
        message: "Internal Server Error",
      }),
    );
  }
};

const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/":
      requestLogger("HOME ROUTE");
      res.writeHead(200, {
        "Content-Type": "text/plain",
      });
      return res.end("You are on the Home-page");

    case "/contact-us":
      requestLogger("CONTACT-US ROUTE");
      res.writeHead(200, {
        "Content-Type": "text/plain",
      });
      return res.end(
        "You can contact with me on email:aayush25vyas@gmail.com or contact-no:9644066282",
      );

    case "/tweet/create":
      postTweets(req, res);
      return;

    case "/tweet/get":
      getTweets(req, res);
      return;
    default:
      res.writeHead(404, {
        "Content-Type": "application/json",
      });
      return res.end(
        JSON.stringify({
          success: false,
          message: "No Route found",
        }),
      );
  }
});

module.exports = server;
