const str = "aabbcddee"; //c

const arrObj = {};

for (const char of str) {
  if (arrObj[char]) {
    arrObj[char] += 1;
  } else {
    arrObj[char] = 1;
  }
}

for (const char of str) {
  if (arrObj[char] === 1) {
    console.log(char);
    break;
  }
}