// objects in js
const movieInfo = {
    movieName:"akanda2",
    heroName:"balayya",
    directName:"boyapati"
}
//how to get 
console.log(movieInfo.directName);//using dot operator for accessing the object
console.log(movieInfo["heroName"]);
//for in loop to get all the details (use in)
for( let info in movieInfo) {
    console.log(movieInfo[info]);
} 
//ES 6+ new features
//object.keys
Object.keys(movieInfo).forEach((key)=>{
console.log(key);
})
//to get only values
//object.values
Object.values(movieInfo).forEach((valu)=>{
console.log(valu);
})
// to get key and values
//object.entries
Object.entries(movieInfo).forEach((entry)=>{
    console.log(entry[0] + " " + entry[1]);
})
//for of loop
for(let [info,infoValue] of Object.entries(movieInfo)) {
    console.log(info + " " + infoValue);
}

// nested object
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }
  console.log(myObj.cars[0].models);
  // cart object
  const placedOrder = {
    products:[
          {  pid:1001,pname:"drone",prize:30000} ,
        { pid:2345,pname:"ac",prize:20000 }
    ],
    shippingaddress:{
        area:"vadlamudi",
        street:"vignan clg",
        pincode:522213
    },
    userInfo:{
        uid:10094,
        uname:"maggi"
    }
  } 
  console.log(placedOrder.userInfo.uname);