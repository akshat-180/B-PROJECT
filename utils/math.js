const fibonacci = (n) => {
  if (n > 78) throw new Error("Fibonacci value too large");

  const res = [0, 1];
  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return n === 1 ? [0] : res.slice(0, n);
};

const isPrime = (num) => {
  if (typeof num !== "number" || !Number.isInteger(num)) {
    throw new Error("Prime array must contain only integers");
  }

  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= num / i; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
};

const primeFilter = (arr) => {
  if (!Array.isArray(arr)) {
    throw new Error("Prime input must be an array");
  }
  return arr.filter(isPrime);
};

const validateNumberArray = (arr, name) => {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error(`${name} input must be a non-empty array`);
  }

  arr.forEach((num) => {
    if (typeof num !== "number" || !Number.isInteger(num)) {
      throw new Error(`${name} array must contain only integers`);
    }
  });
};

const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);

const lcmArray = (arr) => {
  validateNumberArray(arr, "LCM");
  return arr.reduce((a, b) => lcm(a, b));
};

const hcfArray = (arr) => {
  validateNumberArray(arr, "HCF");
  return arr.reduce((a, b) => gcd(a, b));
};

module.exports = {
  fibonacci,
  primeFilter,
  lcmArray,
  hcfArray
};
