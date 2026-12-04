/**
 ** Using FS Module to read and write files
 */
const fs = require("node:fs");
/**
 * - Here we use require('node:fs') which we more specifically import nodejs inbuilt fs module that's avoid name collision of modules if any module have same name in third-party or custom module.
 *
 * - This import statement is applicable in newer version of nodejs not compatible with older ones.
 */

/**
 * ? Let's read file with the help of fs module
 *  here the point is every or some methods have two approach one is normal and second is sync methods which block the execution.
 */

const fileContent = fs.readFileSync("note.txt", "utf-8");
// here we are using fs.readFileSync which helps to read file synchronously.

console.log(fileContent);

/**
 * ? Let's create file with help of fs module
 */
fs.writeFileSync(
  "copy.txt",
  "We are writing this file with help of fs module method",
  "utf-8",
);
/**
 * This fs.writeFileSync method helps to create new file with content
 *
 * Let's add more content to it.
 */

// fs.writeFileSync('copy.txt', 'Adding more content', 'utf-8'); Here issue is re-write the content of whole file

/**
 * To add more content in exiting file we use fs.appendFile() method
 */

fs.appendFileSync("copy.txt", `\n ${fileContent}`, "utf-8");

/**
 * ? We can create directory also with the help of fs.mkdir() method
 */
// fs.mkdirSync('folder-1');

/**
 * Let's create dir with sub-dir
 */

fs.mkdirSync("folder-2/sub-folder/child-folder", { recursive: true });
// for sub-directories we have to add second argument options with recursive:true property

/**
 * If we want to delete directories than we use fs.rmdirSync() and rmSync() method
 */

// fs.rmdirSync("folder-1");
fs.rmSync("folder-2/sub-folder/child-folder", { recursive: true, force: true });
// It's delete child-folder
fs.rmSync("folder-2/sub-folder", { recursive: true });
// It's delete sub-folder
fs.rmdirSync('folder-2');

/**
 * ? Similarly we delete the files also with the help of fs.unlinkSync() method 
 */

fs.unlinkSync('copy.txt'); 