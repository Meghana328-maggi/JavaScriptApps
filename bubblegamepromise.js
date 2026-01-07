//Bubble game logic
const bubbleScore = new Promise((resolve, reject) => {
  let num = Math.floor(Math.random() * 10);
  //to know the number what it takes
  console.log(num);
  //to execute the functions independently
  if (num >= 5) {
    resolve("High score");
  } else {
    reject("Low score");
  }
});
//to call promise
bubbleScore
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
