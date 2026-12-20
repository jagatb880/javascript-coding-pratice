// Move all zeros to the end of the array while preserving the order of
// non-zero elements. Input: [0, 1, 0, 3, 12, 0, 5].

const arr = [0, 1, 0, 3, 12, 0, 5];

const result = [
  ...arr.filter((num) => num !== 0),
  ...arr.filter((num) => num === 0),
];

console.log(result);