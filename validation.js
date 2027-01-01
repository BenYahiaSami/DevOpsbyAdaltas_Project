// Data validation: pure functions, no server and no database

// Returns true if value is a text of at least minLen characters and at most maxLen characters (outer spaces ignored)
function isProperlyFilled(value, minLen, maxLen) {
  if (typeof value !== "string") return false; // value must be a string before trimming
  const len = value.trim().length; // get the trimmed length of the value, 0 if value is null or undefined
  return len >= minLen && len <= maxLen; // check if the value's length is between minLen and maxLen
}


//Return true if the date is in the format YYYY-MM-DD
function isValidDate(value) {
  if (typeof value !== "string") return false;
  const date = new Date(value); // turn the text into a date object
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value; // check if the date matches the YYYY-MM-DD format
}


// Returns an error message, or null when the data is correct
function validateUserData({ username, firstname, lastname, birthdate }) {
  if (!isProperlyFilled(username, 3, 15)) return "username must be between 3 and 15 characters";
  if (!isProperlyFilled(firstname, 1, 50)) return "firstname must be between 1 and 50 characters";
  if (!isProperlyFilled(lastname, 1, 50)) return "lastname must be between 1 and 50 characters";
  if (!isValidDate(birthdate)) return "birthdate must be a valid date in the format YYYY-MM-DD";
  return null; // no error, data is correct
}

module.exports = { validateUserData }; // {} purpose: export the function as a property of an object so it can be imported elsewhere