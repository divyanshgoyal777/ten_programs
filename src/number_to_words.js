const belowTen = {
  1: "One",
  2: "Two",
  3: "Three",
  4: "Four",
  5: "Five",
  6: "Six",
  7: "Seven",
  8: "Eight",
  9: "Nine",
};

const belowTwenty = {
  10: "Ten",
  11: "Eleven",
  12: "Twelve",
  13: "Thirteen",
  14: "Fourteen",
  15: "Fifteen",
  16: "Sixteen",
  17: "Seventeen",
  18: "Eighteen",
  19: "Nineteen",
};

const belowHundred = {
  20: "Twenty",
  30: "Thirty",
  40: "Forty",
  50: "Fifty",
  60: "Sixty",
  70: "Seventy",
  80: "Eighty",
  90: "Ninety",
};

const convertGroup = (n, divisor, unit) => {
  const quotient = Math.floor(n / divisor);
  const remainder = n % divisor;

  return (
    numberToWords(quotient) +
    " " +
    unit +
    (remainder ? " " + numberToWords(remainder) : "")
  );
};

const numberToWords = (n) => {
  if (n < 0) return "Minus " + numberToWords(Math.abs(n));
  if (n === 0) return "Zero";
  if (n < 10) return belowTen[n];
  if (n < 20) return belowTwenty[n];
  if (n < 100)
    return (
      belowHundred[Math.floor(n / 10) * 10] +
      (n % 10 ? " " + numberToWords(n % 10) : "")
    );
  if (n < 1000) return convertGroup(n, 100, "Hundred");
  if (n < 1000000) return convertGroup(n, 1000, "Thousand");
  if (n < 1000000000) return convertGroup(n, 1000000, "Million");

  return convertGroup(n, 1000000000, "Billion");
};

module.exports = { numberToWords };
