//promises chaining
const bookTicket = () => {
  return new Promise((resolve, reject) => {
    resolve("ticket booked");
  });
};
const getPopcorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "popcorn obtained");
  });
};
const getCoke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Coke obtained");
  });
};
//to execute
bookTicket()
  .then((result) => {
    return getPopcorn(result);
  })
  .then((result) => {
    console.log("wanna to go movie" + result);
  })
  .catch((error) => {
    console.log(error);
  })
  
