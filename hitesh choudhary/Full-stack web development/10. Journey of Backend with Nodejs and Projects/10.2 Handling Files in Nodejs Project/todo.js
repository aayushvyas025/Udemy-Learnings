const fs = require("node:fs");
// const {argv} = require("node:process");

/**
 * ? Here we are using process.argv property which returns an array containing the command-line arguments passed when the Nodejs process was launched. The first element will be process.execPath.
 *  So in this method
 *    --> argv[0] is absolute execution path
 *    --> argv[1] is absolute path of dir where we using command line argument.
 *    --> after argv[1] all are the arguments we are passing
 */

// argv.forEach((val, idx) => {
//     console.log(`${idx}: ${val}`);
// })

// command line function

const filePath = "./tasks.json";

const fetchTask = () => {
  try {
    const dataBuffer = fs.readFileSync(filePath, "utf-8");
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (error) {
    return [];
  }
};

const saveTask = (tasks) => {
  const dataJSON = JSON.stringify(tasks);
  fs.writeFileSync(filePath, dataJSON, "utf-8");
};

const taskList = () => {
  const tasks = fetchTask();
  console.log("Task lists of your: ");
  console.log(tasks);
};

const addTask = (task) => {
  if (!task) return;
  const tasks = fetchTask();
  tasks.push({ task });
  saveTask(tasks);
  console.log(`${task} added successfully`);
};

const removeTask = (id) => {
  const tasks = fetchTask();
  const updatedList = tasks.filter((_, idx) => idx !== id);
  console.log('Task Deleted successfully')
  saveTask(updatedList);
};

function commandType(command, argument) {
  switch (command) {
    case "add":
      addTask(argument);
      break;
    case "list":
      taskList();
      break;

    case "remove":
      removeTask(parseInt(argument));
      break;

    default:
      console.log("Command not found");
  }
}

const command = process.argv[2];
const argument = process.argv[3];

commandType(command, argument);
