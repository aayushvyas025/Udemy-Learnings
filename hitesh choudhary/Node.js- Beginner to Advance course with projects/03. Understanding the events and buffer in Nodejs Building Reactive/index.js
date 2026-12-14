const ChatRoom = require("./topics/03. Building Realtime chat app with custom events/program");

const chat = new ChatRoom();

chat.on("join", (user) => {
  console.log(`${user} joins the Chat Room`);
});

chat.on("message", (user, msg) => {
  console.log(`Message send: ${msg} by ${user}`);
});

chat.on("leave", (user) => {
  console.log(`${user} leave the chat`);
});

chat.join("Aayush Vyas");
chat.join("John Doe");

const users = chat.getAllUsers();
console.log(users);

chat.sendMessage("John Doe", "Hello how are you ?");
chat.sendMessage("Aayush Vyas", `Hi John What's going on`);

chat.leave("Aayush Vyas");
