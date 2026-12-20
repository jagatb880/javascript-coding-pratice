const arr = [1310, 555, 22, 8, 26, 155];

let largest = -Infinity;
let secondLargest = -Infinity;

for (num of arr) {
  if (num > largest) {
    secondLargest = largest;
    largest = num;
  } else if (num > secondLargest && num != largest) {
    secondLargest = num;
  }
}

console.log(secondLargest);