const arr = [1, 2, 3, 2, 4, 5, 3, 6];

const newArr = {};
const duplicateArr = [];
for (ar of arr) {
  if (newArr[ar]) {
    newArr[ar] += 1;
  } else {
    newArr[ar] = 1;
  }
  if (newArr[ar] == 2) {
    duplicateArr.push(ar);
  }
}

console.log(duplicateArr);