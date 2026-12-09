const fs = require("node:fs");
const os = require("node:os");
const EventEmitter = require("node:events");

class Logger extends EventEmitter {
  log(message) {
    this.emit("message", { message });
  }
}

const logger = new Logger();
const logFile = "./eventLogs.txt";

const saveFileLogs = (event) => {
  const logMessage = `${new Date().toISOString()} - ${event.message} \n`; 
  fs.appendFileSync(logFile, logMessage)

};

logger.on('message', saveFileLogs); 

setInterval(() => {
  const memoryUsage = (os.freemem() / os.totalmem()) * 100; 
  logger.log(`Current memory usage: ${memoryUsage.toFixed(2)}`)
}, 3000)

logger.log('Application started'); 
logger.log('Application event occurred'); 
