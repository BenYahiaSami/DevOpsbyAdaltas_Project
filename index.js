const app = require("./app");          // load the application from app.js

const port = process.env.PORT || 3000; // use the PORT variable, else 3000


app.listen(port, (err) => {            // start listening for requests
    if (err) throw err;                // stop if startup fails
    console.log("Server listening on port " + port);
});