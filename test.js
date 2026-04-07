const { add, subtract } = require('./add');

if (add(2, 3) !== 5) {
  throw new Error("Test failed: add(2, 3) must equal 5.");
}

if (subtract(5, 2) !== 3) {
  throw new Error("Test failed: subtract(5, 2) must equal 3.");
}

console.log("All tests passed!");
