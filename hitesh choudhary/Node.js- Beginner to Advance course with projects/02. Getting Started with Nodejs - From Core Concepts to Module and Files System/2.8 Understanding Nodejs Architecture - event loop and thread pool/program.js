/**
 * * The Internal Architecture of Nodejs Event Loop and Thread pool  
 *  Understand that we have two approach to complete our task 
 *   - Blocking Way - Synchronous Way. 
 *   - Non-Blocking Way - Asynchronous Way. 
 *   
 *  Let's understand How Nodejs internally work with both approach 
 *  
 * ? Suppose you setup the web-server in nodejs 
 * 
 *                                              Nodejs Web Server 
 *                                __________________________________________________________________________
 *           Request             |   ___________                    _____________________                  |
 *   User 1 -------------------> |   |         |                    |                   |                  |
 *                               |   | User 4  |                    |  Event-loop       |                  |
 *   User 2 -------------------> |   |________|  <----------------  | Event-loop        |       _________  |
 *            Request            |   | User 3 |                     |  task is to       |------|Blocking|  |
 *                               |   |________|                     | manage and assign |      |________|  |
 *   User 3 -------------------->|   | User 2 |                     | task to blocking  |                 |
 *          Request              |   |________|                     |, non-blocking than|                 |
 *                               |   | User 1 |                     | to thread-pool    |                 |
 *            Request            |   |________|                     |___________________|                 |
 *   User 4 -------------------->|                                           |           _________        |
 *                               |  Event - Queue                            |--------- | Non     |       |
 *                               | All the user interaction                  |          |Blocking|       |
 *                               | (request) will stored in event-queue      |          |________|       |
 *                               | In FIFO Stack                                                         |
 *                               |___________________________________________|___________________________| 
 *                                                                           |
 *                                                        __________________|___________________
 *                                                       |                                      |
 *                                                       |  Thread-pool         Thread-pool     |
 *                                                       |    Worker - 1         Worker -2      |
 *                                                       |                                      |
 *                                                       |  Thread-pool         Thread-pool     |
 *                                                       |  Worker - 3          Worker - 4      |
 *                                                       |______________________________________|
 *                                                          Thread Pool with default Four worker 
 * ?          This is the Internal Architecture of Nodejs how they manage Blocking and Non-Blocking Task 
 */        


/**
 * ?  Understanding How Node.js Architecture Works When Creating a Web Server 
 *  1. Node.js executes JavaScript code on a single main thread. When multiple users send requests to a web server, Node.js handles incoming network events through its event-driven architecture.
 * 2. The Event Loop is responsible for coordinating the execution of JavaScript callbacks and asynchronous operations. It processes callbacks through different phases and handles operations when they become ready.
 * 3. When an asynchronous operation requires filesystem or certain system-level operations, Node.js uses the libuv Thread Pool to perform those operations without blocking the main JavaScript thread.
 * 4. The libuv Thread Pool has 4 workers by default. These workers can execute certain operations simultaneously which we can extend also.
 * 5. Not every asynchronous operation requires the Thread Pool. Network I/O operations, including many database queries, generally rely on operating-system asynchronous I/O mechanisms instead.
* 6. JavaScript execution on the main Node.js thread is single-threaded by default. Synchronous code executes directly, whereas asynchronous callbacks execute when their respective operations are ready and the Event Loop can process them. 
 */