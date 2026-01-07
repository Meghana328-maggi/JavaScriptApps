// async await logic
const movieresult = () => {
  const movieRating = new Promise((resolve, reject) => {
    let rating = 3.5;
    if (rating > 4) {
      resolve("Good movie ");
    } else {
      reject("Waste of our time");
    }
  });
};
//to call promise  with async await
const result = async () => {
  try {
    const res = await movieresult();
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
result();
