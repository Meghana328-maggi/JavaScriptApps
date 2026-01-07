let month = 30;
const year = 365;
let numberOfDays = 1000;

let resultYears = numberOfDays / year;
console.log(Math.floor(resultYears));

numberOfDays = numberOfDays % year;
console.log(Math.floor(numberOfDays));

let resultMonth = numberOfDays / month;
console.log(Math.floor(resultMonth));
