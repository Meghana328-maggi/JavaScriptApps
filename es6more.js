//es6 more in js
//multi line strings
let desc = `Top college in AP 
more recruitments
support many activities` ;//(`` back ticks)
console.log(desc);

//string interpolation
let firstName = "Meghana";
let lastName = "Katta";
console.log(`${firstName} ${lastName}`);

//array destructive
let products = ["Real me","LG","Vivo"];
let[brand1,brand2,brand3]=products;
console.log(brand1);
console.log(brand2);
console.log(brand3);

//object destructing
const movieInfo = {
    moviename:"Bahubali",
    moviedirect:"Rajamouli",
    producer:"shobu"
};
let {moviename,moviedirect,producer} =movieInfo ;
console.log(moviename);
console.log(moviedirect);
console.log(producer);


