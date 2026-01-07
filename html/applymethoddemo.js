// apply method
const studentInfo = {
  studentDetails: function (qualification, branch) {
    return this.rollno + "" + this.stuName + " " + qualification + "" + branch;
  },
};
const student = {
  rollno: 592,
  stuName: "Meghanajoseph",
};
console.log(studentInfo.studentDetails.apply(student, ["Btech, CSE"]));

