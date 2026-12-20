// Write a createCounter() function so that two counters created from
// it maintain independent counts.

function createCounter() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1
console.log(counter1()); // 3
console.log(counter2()); // 2