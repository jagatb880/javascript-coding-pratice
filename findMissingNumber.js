const arr = [1, 2, 3, 5, 6];

let n = arr.length + 1;

let expectedSum = (n * (n + 1)) / 2;

let actualSum = 0;

for (const num of arr) {
  actualSum += num;
}

console.log(expectedSum - actualSum);

////////////////////////

const arr1 = [1, 2, 4, 5, 7, 8, 9];
const missing = [];

for (let i = 1; i <= Math.max(...arr1); i++) {
  if (!arr1.includes(i)) {
    missing.push(i);
  }
}

console.log(missing);