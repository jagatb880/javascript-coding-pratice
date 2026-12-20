const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];

const set = new Set(arr1);
const result = [];

for (const num of arr2) {
  if (set.has(num)) {
    result.push(num);
  }
}

console.log(result);