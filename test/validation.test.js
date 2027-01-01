// Unit tests: test validateUserData without server and database
const test = require("node:test");
const assert = require("node:assert");
const { validateUserData } = require("../validation")


const validUser = {
    username: "Valid User",
    firstname: "Valid",
    lastname: "User",
    birthdate: "1990-01-01"
};

test("Accept a valid user", () => {
    assert.strictEqual(validateUserData(validUser), null); // check is the function return null which mean no error has been found

});

test("Refuse an invalid user (wrong birthdate)", () => {
    const error = validateUserData({ ...validUser, birthdate: "2000-02-30" }) // copy all the values of validUser, and modify birthdate with an invalid value
    assert.match(error, /^birthdate/); // check if there is an error and that it starts with birthdate (we don't want the error to linked to an other parameter)
});