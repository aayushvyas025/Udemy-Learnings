# Introduction to Nodejs and LibUV

## What is Backend in Web Development

- **The Backend** is the behind-the-scenes technology that receives requests triggered when a user interacts with the client side (Frontend UI). Based on that request, the backend processes the data, interacts with databases if needed, and sends the appropriate response back to the client.
- The **Request-Response Cycle** is the transmission of data over a network from one machine (client) to another (server). This communication typically happens through an API (Application Programming Interface), using JSON as the standard format to exchange data.

### Components of Backend

A complete backend relies on two core components:
-- Server
-- Database

**Server**:
-- A server is a machine or software program whose main purpose is to listen for and serve requests from the client.
-- Based on the client's request, the server processes the business logic and sends the appropriate response back to the client.
-- Think of the server as the brain of the backend. Developers build servers using various languages and frameworks, such as Java (Spring Boot), Python (Flask, Django, FastAPI), and JavaScript/Node.js (Express.js, NestJS, Fastify).

**Database**:
-- A database securely stores application and user data in a structured way, making it easy to perform CRUD operations (Create, Retrieve, Update, and Delete).
-- When a server needs data to fulfill a request, it queries the database. The database executes the query and returns the requested data back to the server so it can be sent to the client.

## What is Nodejs ?

Originally, JavaScript was built to run exclusively inside web browsers to add interactivity and dynamic content to web pages. Over time, JavaScript engines like Google’s V8 became significantly faster and more powerful. Alongside the engine, the browser runtime environment provides essential Web APIs—such as the DOM, BOM, timer functions (setTimeout), and the fetch API—allowing JavaScript to manipulate web pages and communicate with servers.

Historically, JavaScript couldn't run outside of a browser. In 2009, software engineer Ryan Dahl solved this by taking the open-source V8 engine and embedding it inside a C++ program. Instead of browser Web APIs, he equipped this new environment with system-level capabilities (powered by libraries like libuv), enabling JavaScript to build web servers, create CLI tools, and access operating system resources like the file system.

**Summary: Node.js is an open-source, cross-platform JavaScript runtime environment that allows developers to execute JavaScript code outside of a web browser**

**npm (Node Package Manager)** is the default package manager that comes bundled when you install Node.js. It consists of a command-line interface (CLI) tool and a massive online database called the **npm registry**.

Instead of building every feature from scratch, developers use npm to boost productivity by reusing existing code. Its core responsibilities include:

-- **Project Initialization:** Setting up new Node.js projects and generating configuration files (package.json) to track project metadata and dependencies.
-- **Dependency Management:** Installing, updating, and removing third-party packages, libraries, and frameworks (such as Express or Mongoose) from the npm registry.
-- **Script Execution:** Running custom automation scripts (like starting a server or running tests) defined within the project.
-- **Publishing:** Allowing developers to register and share their own open-source packages with the community.

## What is LibUV Library

Node.js achieves system-level functionality by combining low-level C/C++ libraries with high-level, built-in JavaScript modules.

#### 1. Core Low-Level Dependencies (C/C++)

-- **libuv**: A cross-platform C library that powers Node.js's asynchronous, non-blocking I/O operations and manages the event loop. It abstracts underlying operating system differences (like epoll on Linux, kqueue on macOS, and IOCP on Windows) to provide a consistent API across platforms.
-- `(Note: Alongside V8 and libuv, Node.js also bundles libraries like OpenSSL for security and llhttp for HTTP parsing.)`

#### 2. Built-in Core Modules (JavaScript APIs)

Node.js provides ready-to-use core modules that act as a bridge between your JavaScript code and those low-level C/C++ libraries:
-- **fs (File System):** Handles reading, writing, updating, and deleting files and directories.
-- **http / https:** Allows Node.js to create web servers and handle incoming HTTP requests and outgoing responses.
-- **os (Operating System):** Provides utility methods to inspect system information such as CPU details, available memory, and platform type.
-- **crypto:** Wraps OpenSSL to provide cryptographic functionality like hashing, encryption, and secure token generation.
