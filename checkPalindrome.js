function checkPalindrome(str) {
  const newStr = str.toLowerCase();
  const revString = newStr.split("").reverse().join("");

  return newStr === revString
    ? "String is Palindrome"
    : "String is not Palindrome";
}

// function checkPalindrome(str) {
//   revString = "";
//   for (const s of str) {
//     revString = s + revString;
//   }

//   return str === revString ? "String is Palindrome" : "String is Palindrome";
// }

// function checkPalindrome(str) {
//   left = 0;
//   right = str.length - 1;
//   newStr = str.toLowerCase();
//   while (newStr[left] < newStr[right]) {
//     if (newStr[left] != newStr[right]) {
//       return "not a plaindrome";
//     }
//     left += 1;
//     right -= 1;
//   }

//   return "is a plaindrome";
// }

console.log(checkPalindrome("Katak"));