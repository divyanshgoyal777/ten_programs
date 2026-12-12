const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const months = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const parseDate = (date) => {
  const [day, month, year] = date.split(" ");

  return [Number(day), months.indexOf(month.toLowerCase()) + 1, Number(year)];
};

const isLeapYear = (year) =>
  year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

const getDaysInMonth = (month, year) =>
  month === 2 && isLeapYear(year) ? 29 : days[month - 1];

const countDays = (days, month, year) => {
  let totalDays = 0;

  for (let i = 1; i < year; i++) {
    totalDays += isLeapYear(i) ? 366 : 365;
  }

  for (let i = 1; i < month; i++) {
    totalDays += getDaysInMonth(i, year);
  }

  totalDays += days;

  return totalDays;
};

const dateDifference = (date1, date2) => {
  const [d1, m1, y1] = parseDate(date1);
  const [d2, m2, y2] = parseDate(date2);

  return Math.abs(countDays(d1, m1, y1) - countDays(d2, m2, y2));
};

module.exports = { dateDifference };
