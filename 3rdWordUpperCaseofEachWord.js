// Given a lowercase string "Dot Net Java angular", print "angular" first,
// followed by the remaining words, and capitalize the third letter of each word.
// You cannot use replace().

const str = "Dot Net Java angular";

let arr = str.split(" ");

// Move angular to first
arr.unshift(arr.pop());
// arr = [arr.pop(), ...arr];

// Capitalize third letter of each word
arr = arr.map((word) => {
  return word.slice(0, 2) + word[2].toUpperCase() + word.slice(3);
});

console.log(arr.join(" "));