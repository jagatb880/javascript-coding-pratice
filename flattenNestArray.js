// Flatten a deeply nested array using a recursive function

const arr = [1, [2, 3], [4, [5, 6]], 7];

function flatten(arr) {
  let result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flatten(arr));