const test = require("node:test");     // built-in test runner
const assert = require("node:assert"); // to check results
const app = require("../app");         // "../" = one folder up


let server, baseUrl, userUrl;
test.before(() => {                 // runs once, before all tests
    server = app.listen(0);
    baseUrl = `http://localhost:${server.address().port}`;
    userUrl = `${baseUrl}/users`;
});
test.after(() => server.close());   // runs once, even if a test fails

const validUser = { username: "sami", firstname: "Sami", lastname: "Ben", birthdate: "2000-01-01" }; // valid user object for tests

// GET tests
// id test
test("GET /users refuses an invalid id", async () => {
    const response = await fetch(`${userUrl}/abc`); // GET by default, no body
    assert.strictEqual(response.status, 404);
});

// POST tests
// Username tests
test("POST /users refuses a short username", async () => {
    // start http server on a random free port

    const response = await fetch(`${userUrl}`, {  // same role as Invoke-RestMethod
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, username: " " }) // too short username
    })
    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^username/); // error message should start with "username"
});



test("POST /users refuses a too long username", async () => {
    // start http server on a random free port

    const response = await fetch(`${userUrl}`, {  // same role as Invoke-RestMethod
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, username: "a".repeat(16) }) // too long username
    });

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^username/); // error message should start with "username"
});

// firstname tests
test("POST /users refuses a short firstname", async () => {


    const response = await fetch(`${userUrl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, firstname: "" }) // too short firstname
    })

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^firstname/); // error message should start with "firstname"
});

test("POST /users refuses a too long firstname", async () => {


    const response = await fetch(`${userUrl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, firstname: "a".repeat(51) }) // too long firstname
    })

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^firstname/); // error message should start with "firstname"
});


//lastname tests
test("POST /users refuses a short lastname", async () => {


    const response = await fetch(`${userUrl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, lastname: "" }) // too short lastname
    })

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^lastname/); // error message should start with "lastname"
});

test("POST /users refuses a too long lastname", async () => {


    const response = await fetch(`${userUrl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, lastname: "a".repeat(51) }) // too long lastname
    })

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^lastname/); // error message should start with "lastname"
});


//birthdate tests
test("POST /users refuses an invalid birthdate", async () => {


    const response = await fetch(`${userUrl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validUser, birthdate: "invalid-date" }) // invalid birthdate
    })

    assert.strictEqual(response.status, 400); // fails if not 400
    const data = await response.json();
    assert.match(data.error, /^birthdate/); // error message should start with "birthdate"
});