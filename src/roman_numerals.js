const nums = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];

const romans = [
  "M",
  "CM",
  "D",
  "CD",
  "C",
  "XC",
  "L",
  "XL",
  "X",
  "IX",
  "V",
  "IV",
  "I",
];

const values = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

const numberToRoman = (number) => {
  if (number === 0) return "Zero";

  let roman = "";

  for (let i = 0; i < nums.length; i++) {
    while (number >= nums[i]) {
      roman += romans[i];
      number -= nums[i];
    }
  }

  return roman;
};

const romanToNumber = (roman) => {
  let number = 0;

  for (let i = 0; i < roman.length; i++) {
    const curr = values[roman[i]];
    const next = values[roman[i + 1]] || 0;

    number += curr < next ? -curr : curr;
  }

  return number;
};

module.exports = { numberToRoman, romanToNumber };
