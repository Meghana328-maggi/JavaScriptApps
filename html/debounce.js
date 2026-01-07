// request data gathering logic
let btn = document.getElementById("demo");
let clickResult = document.getElementById("simple");
let triggerRes = document.getElementById("sample");
//business logic
let clickCount = 0;
let triggerCount = 0;
//debounce method logic
function debounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}
const debounceResult = debounce(() => {
  triggerCount++;
  triggerRes.innerHTML = ` Triggered ${triggerCount}`;
}, 1000);
btn.addEventListener("click", () => {
  clickCount++;
  clickResult.innerHTML = `user entered characters: ${clickCount}`;
  debounceResult();
});
