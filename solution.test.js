// File: solution.test.js
const solution = require("./solution");

// Test Case 1: The main example from the problem description
test("calculates sums and interpolates for a full week", () => {
  const D = {
    "2020-01-01": 4,
    "2020-01-02": 4,
    "2020-01-03": 6,
    "2020-01-04": 8,
    "2020-01-05": 2,
    "2020-01-06": -6,
    "2020-01-07": 2,
    "2020-01-08": -2,
  };
  // 2020-01-01 is a Wed. Let's find the sums:
  // Mon: -6, Tue: 2, Wed: 4-2=2, Thu: 4, Fri: 6, Sat: 8, Sun: 2
  const expectedOutput = {
    Mon: -6,
    Tue: 2,
    Wed: 2,
    Thu: 4,
    Fri: 6,
    Sat: 8,
    Sun: 2,
  };
  expect(solution(D)).toEqual(expectedOutput);
});

// Test Case 2: The interpolation example
test("correctly interpolates missing Thursday and Friday", () => {
  const D = {
    "2020-01-01": 6, // Wed
    "2020-01-04": 12, // Sat
    "2020-01-05": 14, // Sun
    "2020-01-06": 2, // Mon
    "2020-01-07": 4, // Tue
  };
  const expectedOutput = {
    Mon: 2,
    Tue: 4,
    Wed: 6,
    Thu: 8,
    Fri: 10,
    Sat: 12,
    Sun: 14,
  };
  expect(solution(D)).toEqual(expectedOutput);
});
