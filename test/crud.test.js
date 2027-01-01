// API test. test the CRUD with the databse

const test = require("node:test");
const assert = require("node:assert");
const app = require("../app");
const pool = require("../db_users");

let server, userUrl;
test.before(() => {
    server = app.listen(0)
    userUrl = `http://localhost:${server.address().port}/users`;
});

test.after(async () => {
    server.close();
    await pool.end();
});

const testUser = {
    username: "Test User",
    firstname: "Test",
    lastname: "User",
    birthdate: "1990-01-01"
};
const json = { "content-type": "application/json" };

test("create, read, update, delete", async () => {
    //Create
    let response = await fetch(userUrl, { method: "POST", headers: json, body: JSON.stringify(testUser) });
    assert.strictEqual(response.status, 201);
    const id = (await response.json()).user.id;


    //Read
    response = await fetch(`${userUrl}/${id}`);
    assert.strictEqual(response.status, 200) // check if got an answer
    assert.strictEqual((await response.json()).username, "Test User") // check if the answer is the good one

    // Update
    const changedUser = { ...testUser, username: "New Test User" }
    response = await fetch(`${userUrl}/${id}`, { method: "PUT", headers: json, body: JSON.stringify(changedUser) });
    assert.strictEqual(response.status, 200)
    assert.strictEqual((await response.json()).user.username, "New Test User");

    // Delete
    response = await fetch(`${userUrl}/${id}`, { method: "DELETE" });
    assert.strictEqual(response.status, 200);

    // The user no longer exists
    response = await fetch(`${userUrl}/${id}`);
    assert.strictEqual(response.status, 404);
});


