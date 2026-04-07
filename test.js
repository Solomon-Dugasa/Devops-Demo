const add = require('./add'); // importing from add.js (previously created) or change to './index' if needed.

if (add(2, 3) !== 5) {
  throw new Error("Test failed: add(2, 3) must equal 5.");
}

console.log("Test passed");
