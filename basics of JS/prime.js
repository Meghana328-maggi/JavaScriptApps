let num = 27;
let flag = 1;
for (let i = 2; i < num; i++) {
  if (num % i == 0) {
    flag = 0;
    break;
  }
  console.log(eval(10 + 20 * 3));
}
if (flag == 1) {
  console.log("prime");
} else {
  console.log("Not Prime");
  document.getElementById("result").textContent = "Not Prime";
}
