/*
// basic funstion app
function App1() {
  const name = "meghana";
  const age = 19;
  console.log(`my name is ${name} and my age is ${age}`);
}
App1();
//arrow function
const App2 = () => {
  const name = "maggi";
  const age = "24";
  console.log(`my name is ${name} and my age is${age}`);
};
App2();
//
const nums = [1, 2, 3, 4];
function double(n) {
  return n * 2;
}
const result = nums.map(double);
console.log(result);
//this is return objects
const result=nums.map((n)

const nums = [1, 2, 3, 4];
function isEven(n) {
  return n % 2 === 0; //3 equal symbols
}
const result = nums.filter(isEven);
console.log(result);


const users = [
  { name: "A", age: 17, marks: 80 },
  { name: "B", age: 21, marks: 75 },
  { name: "C", age: 19, marks: 38 },
];
const result = users.filter((u) => u.marks >= 60);
console.log("passed students:");
console.log(result);
const result1 = users.filter((u) => u.marks <= 60);
console.log("failed students:");
console.log(result1);

const nums = [1, 2, 3];
function sum(acc, n) {
  return acc + n;
}
const result = nums.reduce(sum, -12);
console.log(result);

const nums = [1, 1, 1];
const result = nums.reduce((total, num) => total + num, 0);
console.log(result);*/
const students = [
  { name: "A", marks: 40, atte: 20 },
  { name: "B", marks: 70, atte: 30 },
  { name: "C", marks: 90, atte: 20 },
];
const total = students
  // .filter((s) => s.marks >= 50)
  .map((s) => s.atte)
  .reduce((sum, m) => sum + m, 0);
console.log(total);


