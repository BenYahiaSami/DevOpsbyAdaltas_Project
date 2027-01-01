
// Initialize this application
const express = require("express"); // load the library
const app = express();              // create the application
app.use(express.json());            // turn incoming JSON into req.body


// connect the app to the database
const pool = require("./db_users") // ./ means the current directory. If removed, Node.js will look for a module in the node_modules folder named db_users.

// variable and constants
const COLUMNS = "id, username, firstname, lastname, birthdate::text" // columns sent back to the client in responses
const { validateUserData } = require("./validation") // with {} validation is still completely charged but only the desired function are local variables in this file


//Runs before every route that has ":id"
app.param("id", (req, res, next, id) => {
  if (!/^[1-9]\d{0,3}$/.test(id)) {// Regex :  start with a number between 1 and 9, followed by up to 3 digits (id between 1 and 9999)
    return res.status(404).json({ error: "invalid id" });
  }
  next();
});

// Application routes

// Health check
app.get("/health", async (req, res) => {  //async necessary to use await inside the function
  try {
    await pool.query("SELECT 1"); // check the connection with a database with a simple query. 
    res.json({ status: "ok" });
  } catch (error) {
    console.error("Database connection error:", error.message)
    res.status(503).json({ status: "database unreachable" })
  }
});

// Create
app.post("/users", async (req, res) => {
  const data = req.body ?? {}; // use the incoming JSON data or an empty object if not provided

  const error = validateUserData(data);
  if (error) return res.status(400).json({ error });

  const result = await pool.query(
    `INSERT INTO users (username, firstname, lastname, birthdate)
    VALUES ($1, $2 ,$3, $4) 
    RETURNING ${COLUMNS}`,
    [data.username, data.firstname, data.lastname, data.birthdate]
    // insert the user into the database and return the inserted row. separate the SQL query from the parameter values  to prevent SQL injection attacks.
  );
  res.status(201).json({
    message: "POST /users successful",
    user: result.rows[0]
  }); // respond with the inserted user data
});


// Read ALL
app.get("/users", async (req, res) => {
  const result = await pool.query(`SELECT ${COLUMNS} FROM users ORDER BY id`); // get all users from the database ordered by id
  res.json(result.rows); // respond with the list of all users
})

// Read One
app.get("/users/:id", async (req, res) => {
  const result = await pool.query(`SELECT ${COLUMNS} FROM users WHERE id = $1`, [req.params.id]);
  if (result.rowCount === 0) return res.status(404).json({ error: "user not found" }); // we use === instead of == as it checks both value and type
  res.json(result.rows[0]); // respond with the found user data
});

// Update
app.put("/users/:id", async (req, res) => {
  const data = req.body ?? {};
  const error = validateUserData(data);
  if (error) return res.status(400).json({ error });
  const result = await pool.query(`
    UPDATE users SET username = $1, firstname = $2, lastname = $3, birthdate = $4
    WHERE id = $5
    RETURNING ${COLUMNS}`,
    [data.username, data.firstname, data.lastname, data.birthdate, req.params.id]
  );
  if (result.rowCount === 0) return res.status(404).json({ error: "user not found" });
  res.json({
    message: "PUT /users/:id successful",
    user: result.rows[0]
  });
});

// Delete
app.delete("/users/:id", async (req, res) => {

  const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING ${COLUMNS}`, [req.params.id]);
  if (result.rowCount === 0) return res.status(404).json({ error: "user not found" });
  res.status(200).json({
    message: "DELETE /users/:id successful",
    user: result.rows[0]
  })

});

module.exports = app;

