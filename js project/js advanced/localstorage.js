let student = {
    name: "Kaviya",
    age: 17,
    course: "Computer Science"
};

let jsonData = JSON.stringify(student);
localStorage.setItem("studentData", jsonData);
let data = localStorage.getItem("studentData");
let studentObj = JSON.parse(data);
console.log(studentObj);