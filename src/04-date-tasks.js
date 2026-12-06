function parseDataFromRfc2822(value) {
  return Date.parse(value);
}

function parseDataFromIso8601(value) {
  return Date.parse(value);
}

function isLeapYear(date) {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function timeSpanToString(startDate, endDate) {
  const diff = endDate - startDate;
  const hours = String(Math.floor(diff / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  const ms = String(diff % 1000).padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${ms}`;
}

function angleBetweenClockHands(date) {
  const hours = date.getUTCHours() % 12;
  const minutes = date.getUTCMinutes();
  const angle = Math.abs(30 * hours - 5.5 * minutes);
  const minAngle = Math.min(angle, 360 - angle);
  return (minAngle * Math.PI) / 180;
}

function getDay(day, isLeap) {
  const year = isLeap ? 2000 : 2001;
  const date = new Date(year, 0, day);
  const month = date.toLocaleString('en-US', { month: 'long' });
  return `${month}, ${date.getDate()}`;
}

module.exports = {
  parseDataFromRfc2822,
  parseDataFromIso8601,
  isLeapYear,
  timeSpanToString,
  angleBetweenClockHands,
  getDay,
};
