const { Pool } = require("pg"); // import the Pool class from the pg library to manage PostgreSQL connections

const pool = new Pool({
    statement_timeout: 10000, // set the statement timeout to 10 seconds
    connectionTimeoutMillis: 10000 // set the connection timeout to 10 seconds
})

module.exports = pool; // export the pool instance for use in other modules