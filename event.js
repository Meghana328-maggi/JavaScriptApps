// events in js

function  buttonResult () {
    alert ("Hi");
}
let btnValue = document.getElementById("demo");
btnValue.addEventListener("click",buttonResult);

//click logic with arrow function

const buttonResult1 = ()=>{
    alert ("hellooooo");
}
let  butvalue = document.getElementById("simple");
butvalue.addEventListener("click",buttonResult1);

//mouse over and mouse out logic

let h2value = document.getElementById("info");
const mouseoverLogic = ()=>{
h2value.style.color = "blue";
}; 
const mouseoutLogic = () => {
    h2value.style.color = "";
}
h2value.addEventListener("mouseover",mouseoverLogic);
h2value.addEventListener("mouseout",mouseoutLogic);

