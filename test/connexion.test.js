const test = require("node:test"); // Import the Node.js test module
const assert = require("node:assert"); // Import the Node.js assert module
const pool = require("../db_users"); // Import the database connection pool from db_users.js

test.after(() => pool.end());  // close the pool after the tests have finished

test("The database connection is established", async () => {
    const result = await pool.query("SELECT 1 AS result"); // Execute a simple query to check the connection
    assert.strictEqual(result.rows[0].answer, 1);
})