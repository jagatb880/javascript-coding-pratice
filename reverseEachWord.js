const str = "hello world backend";

const strArr = str.split(" ");
const newArr = [];

for (const arr of strArr) {
  newArr.push(arr.split("").reverse().join(""));
}

console.log(newArr.join(" "));