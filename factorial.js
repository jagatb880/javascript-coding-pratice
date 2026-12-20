function factorial(num) {
  if (num < 0) {
    return "Undefined for negative numbers";
  }

  result = 1;
  for (i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(3));