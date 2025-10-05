//Add the modules
const WebSocket = require("ws");
const path = require("path");
const express = require("express");

const { Configuration, OpenAIApi } = require("openai");

const configuration = new Configuration({
  apiKey: "USE-YOUR-OWN",
});
const openai = new OpenAIApi(configuration);
async function getResponse(query) {
  const completion = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: query }],
  });
  return completion.data.choices[0].message.content;
}

let app = express();
app.use("/public", express.static("public"));
const server = new WebSocket.Server({ port: 8080 });

server.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("message", (message) => {
    getResponse(message.toString()).then((res) => {
      socket.send(res);
    });
  });

  socket.on("close", () => {
    console.log("Client disconnected");
  });
});
app.listen(8000, () => {
  console.log("listening at port 8000");
});
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/auth/login", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});
