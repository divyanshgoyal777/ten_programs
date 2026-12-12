const assert = require("node:assert");
const { describe, it } = require("node:test");
const { numberToWords } = require("../src/number_to_words");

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
