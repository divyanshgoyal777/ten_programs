const assert = require("node:assert");
const { describe, it } = require("node:test");
const { numberToWords } = require("../src/number_to_words");
const { numberToRoman, romanToNumber } = require("../src/roman_numerals");
const { dateDifference } = require("../src/date_difference");

describe("Number to Words", () => {
  it("0 should return Zero", () => {
    assert.strictEqual(numberToWords(0), "Zero");
  });

  it("1 should return One", () => {
    assert.strictEqual(numberToWords(1), "One");
  });

  it("10 should return Ten", () => {
    assert.strictEqual(numberToWords(10), "Ten");
  });

  it("15 should return Fifteen", () => {
    assert.strictEqual(numberToWords(15), "Fifteen");
  });

  it("21 should return Twenty One", () => {
    assert.strictEqual(numberToWords(21), "Twenty One");
  });

  it("100 should return One Hundred", () => {
    assert.strictEqual(numberToWords(100), "One Hundred");
  });

  it("101 should return One Hundred One", () => {
    assert.strictEqual(numberToWords(101), "One Hundred One");
  });

  it("123 should return One Hundred Twenty Three", () => {
    assert.strictEqual(numberToWords(123), "One Hundred Twenty Three");
  });

  it("1000 should return One Thousand", () => {
    assert.strictEqual(numberToWords(1000), "One Thousand");
  });

  it("1234 should return One Thousand Two Hundred Thirty Four", () => {
    assert.strictEqual(
      numberToWords(1234),
      "One Thousand Two Hundred Thirty Four",
    );
  });

  it("1234567 should return One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven", () => {
    assert.strictEqual(
      numberToWords(1234567),
      "One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven",
    );
  });

  it("1234567908 should return One Billion Two Hundred Thirty Four Million Five Hundred Sixty Seven Thousand Nine Hundred Eight", () => {
    assert.strictEqual(
      numberToWords(1234567908),
      "One Billion Two Hundred Thirty Four Million Five Hundred Sixty Seven Thousand Nine Hundred Eight",
    );
  });

  it("should handle negative numbers", () => {
    assert.strictEqual(numberToWords(-5), "Minus Five");
  });
});

describe("Number to Roman", () => {
  it("0 should return Zero", () => {
    assert.strictEqual(numberToRoman(0), "Zero");
  });

  it("1 should return I", () => {
    assert.strictEqual(numberToRoman(1), "I");
  });

  it("2 should return II", () => {
    assert.strictEqual(numberToRoman(2), "II");
  });

  it("3 should return III", () => {
    assert.strictEqual(numberToRoman(3), "III");
  });

  it("4 should return IV", () => {
    assert.strictEqual(numberToRoman(4), "IV");
  });

  it("5 should return V", () => {
    assert.strictEqual(numberToRoman(5), "V");
  });

  it("9 should return IX", () => {
    assert.strictEqual(numberToRoman(9), "IX");
  });

  it("10 should return X", () => {
    assert.strictEqual(numberToRoman(10), "X");
  });

  it("14 should return XIV", () => {
    assert.strictEqual(numberToRoman(14), "XIV");
  });

  it("19 should return XIX", () => {
    assert.strictEqual(numberToRoman(19), "XIX");
  });

  it("20 should return XX", () => {
    assert.strictEqual(numberToRoman(20), "XX");
  });

  it("40 should return XL", () => {
    assert.strictEqual(numberToRoman(40), "XL");
  });

  it("49 should return XLIX", () => {
    assert.strictEqual(numberToRoman(49), "XLIX");
  });

  it("50 should return L", () => {
    assert.strictEqual(numberToRoman(50), "L");
  });

  it("90 should return XC", () => {
    assert.strictEqual(numberToRoman(90), "XC");
  });

  it("99 should return XCIX", () => {
    assert.strictEqual(numberToRoman(99), "XCIX");
  });

  it("100 should return C", () => {
    assert.strictEqual(numberToRoman(100), "C");
  });

  it("400 should return CD", () => {
    assert.strictEqual(numberToRoman(400), "CD");
  });

  it("500 should return D", () => {
    assert.strictEqual(numberToRoman(500), "D");
  });

  it("900 should return CM", () => {
    assert.strictEqual(numberToRoman(900), "CM");
  });

  it("1000 should return M", () => {
    assert.strictEqual(numberToRoman(1000), "M");
  });

  it("1994 should return MCMXCIV", () => {
    assert.strictEqual(numberToRoman(1994), "MCMXCIV");
  });

  it("2024 should return MMXXIV", () => {
    assert.strictEqual(numberToRoman(2024), "MMXXIV");
  });

  it("3999 should return MMMCMXCIX", () => {
    assert.strictEqual(numberToRoman(3999), "MMMCMXCIX");
  });
});

describe("Roman to Number", () => {
  it("I should return 1", () => {
    assert.strictEqual(romanToNumber("I"), 1);
  });

  it("II should return 2", () => {
    assert.strictEqual(romanToNumber("II"), 2);
  });

  it("III should return 3", () => {
    assert.strictEqual(romanToNumber("III"), 3);
  });

  it("IV should return 4", () => {
    assert.strictEqual(romanToNumber("IV"), 4);
  });

  it("V should return 5", () => {
    assert.strictEqual(romanToNumber("V"), 5);
  });

  it("IX should return 9", () => {
    assert.strictEqual(romanToNumber("IX"), 9);
  });

  it("X should return 10", () => {
    assert.strictEqual(romanToNumber("X"), 10);
  });

  it("XIV should return 14", () => {
    assert.strictEqual(romanToNumber("XIV"), 14);
  });

  it("XIX should return 19", () => {
    assert.strictEqual(romanToNumber("XIX"), 19);
  });

  it("XX should return 20", () => {
    assert.strictEqual(romanToNumber("XX"), 20);
  });

  it("XL should return 40", () => {
    assert.strictEqual(romanToNumber("XL"), 40);
  });

  it("XLIX should return 49", () => {
    assert.strictEqual(romanToNumber("XLIX"), 49);
  });

  it("L should return 50", () => {
    assert.strictEqual(romanToNumber("L"), 50);
  });

  it("XC should return 90", () => {
    assert.strictEqual(romanToNumber("XC"), 90);
  });

  it("XCIX should return 99", () => {
    assert.strictEqual(romanToNumber("XCIX"), 99);
  });

  it("C should return 100", () => {
    assert.strictEqual(romanToNumber("C"), 100);
  });

  it("CD should return 400", () => {
    assert.strictEqual(romanToNumber("CD"), 400);
  });

  it("D should return 500", () => {
    assert.strictEqual(romanToNumber("D"), 500);
  });

  it("CM should return 900", () => {
    assert.strictEqual(romanToNumber("CM"), 900);
  });

  it("M should return 1000", () => {
    assert.strictEqual(romanToNumber("M"), 1000);
  });

  it("MCMXCIV should return 1994", () => {
    assert.strictEqual(romanToNumber("MCMXCIV"), 1994);
  });

  it("MMXXIV should return 2024", () => {
    assert.strictEqual(romanToNumber("MMXXIV"), 2024);
  });

  it("MMMCMXCIX should return 3999", () => {
    assert.strictEqual(romanToNumber("MMMCMXCIX"), 3999);
  });
});

describe("Date difference", () => {
  it("15 March 2024 and 20 April 2024 should return 36 days", () => {
    assert.strictEqual(dateDifference("15 March 2024", "20 April 2024"), 36);
  });

  it("29 February 2020 and 1 March 2024 should return 1462 days", () => {
    assert.strictEqual(
      dateDifference("29 February 2020", "1 March 2024"),
      1462,
    );
  });

  it("31 December 1999 and 1 January 2025 should return 9133 days", () => {
    assert.strictEqual(
      dateDifference("31 December 1999", "1 January 2025"),
      9133,
    );
  });

  it("28 February 2024 and 31 December 2024 should return 307 days", () => {
    assert.strictEqual(
      dateDifference("28 February 2024", "31 December 2024"),
      307,
    );
  });

  it("15 August 1947 and 26 January 2025 should return 28289 days", () => {
    assert.strictEqual(
      dateDifference("15 August 1947", "26 January 2025"),
      28289,
    );
  });

  it("Same dates should return 0 days", () => {
    assert.strictEqual(dateDifference("15 March 2024", "15 March 2024"), 0);
  });

  it("Consecutive dates should return 1 day", () => {
    assert.strictEqual(dateDifference("31 December 2024", "1 January 2025"), 1);
  });

  it("Leap day and the following day should return 1 day", () => {
    assert.strictEqual(dateDifference("29 February 2024", "1 March 2024"), 1);
  });

  it("28 February 1900 and 1 March 1900 should return 1 day", () => {
    assert.strictEqual(dateDifference("28 February 1900", "1 March 1900"), 1);
  });

  it("28 February 2000 and 1 March 2000 should return 2 days", () => {
    assert.strictEqual(dateDifference("28 February 2000", "1 March 2000"), 2);
  });
});
