// Given an array [1, 2, 3, 4, 5, 6], insert 7 after 3 and remove 5. Expected output: [1, 2, 3, 7, 4, 6].

let arr = [1, 2, 3, 4, 5, 6];

arr.splice(3, 0, 7);

arr.splice(5, 1);

console.log(arr);