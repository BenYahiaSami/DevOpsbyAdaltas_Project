// Configuration test

const test = require("node:test");
const assert = require("node:assert");

const names = ["PGHOST", "PGPORT", "PGUSER", "PGPASSWORD", "PGDATABASE"];

for (const name in names) {
    test(`${name} is defined`, () => {
        assert.ok(process.env[name], `Error : ${name} is missing`); // check if the setting exists, display an error message otherwise
    });
}
