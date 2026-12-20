function checkPrime(num) {
  if (num <= 1) return "is not a prime number";

  for (i = 2; i < num; i++) {
    if (num % i == 0) {
      return "is not a prime number";
    }
  }
  return "is a prime number";
}

console.log(checkPrime(17));