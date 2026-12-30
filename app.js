const express = require("express"); // load the library
const app = express();              // create the application
app.use(express.json());            // turn incoming JSON into req.body

const users = new Map();            // in-memory storage: id -> user
let nextId = 1;                     // id of the next user

app.get("/health", (req, res) => { // health check endpoint
  res.json({ status: "ok" });
});

// Create
app.post("/users", (req, res) => {
  const username = req.body?.username; // body contains the incoming JSON data from the request.
  if (!username) return res.status(400).json({ error: "username obligatoire" });
  const user = { id: nextId++, username };
  users.set(user.id, user);
  res.status(201).json(user);
});

// Read
app.get("/users/:id", (req, res) => {
  const user = users.get(Number(req.params.id));
  if (!user) return res.status(404).json({ error: "utilisateur introuvable" });
  res.json(user);
});

// Update
app.put("/users/:id", (req, res) => {
  const user = users.get(Number(req.params.id));
  if (!user) return res.status(404).json({ error: "utilisateur introuvable" });
  if (!req.body?.username) return res.status(400).json({ error: "username obligatoire" });
  user.username = req.body.username;
  res.json(user);
});

// Delete
app.delete("/users/:id", (req, res) => {
  if (!users.delete(Number(req.params.id))) {
    return res.status(404).json({ error: "utilisateur introuvable" });
  }
  res.status(204).end();
});


app.get("/bonjour", (req, res) => {
  res.send("Bonjour !");
})
module.exports = app;

// Check if the value is enough filled with the minimum length specified and that it is a string
function isEnoughFilled(value, minLength) {
  return typeof value === "string" && value.length >= minLength;
}
