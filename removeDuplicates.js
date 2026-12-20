nums = [1, 2, 2, 3, 4, 3, 5, 1];

newNum = [];
for (const num of nums) {
  if (!newNum.includes(num)) {
    newNum.push(num);
  }
}

console.log(newNum);