//bind method
const movieInfo = {
  heroname: "Vijay",
  villanName: "dev shetty",
  movieDetails: function () {
    return this.heroname + "" + this.villanName;
  },
};
const bahubali = {
  heroname: "Prabhas",
  villanname: "Rana daggubati"
};
const movieResult = movieInfo.movieDetails.bind(bahubali);
console.log(movieResult());
