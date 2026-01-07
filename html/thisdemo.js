//this keyword is used to represent the current object
const empInfo = {
  firstName: "Meghana",
  lastName: "Katta",
  empDetails: function () {
    return this.firstName + "" + this.lastName;
  },
};
console.log(empInfo.empDetails());
