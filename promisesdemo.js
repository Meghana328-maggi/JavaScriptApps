//Promises demo
// using movieRating function 
const movieRating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("Good movie ");
  } else {
    reject("Waste of our time");
  }
});
// to call Promise
movieRating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });

