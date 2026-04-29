let check = new Promise((resolve, reject) => {
    let marks = 60;

    if (marks >= 50) {
        resolve("Pass");
    } else {
        reject("Fail");
    }
});

check
    .then(result => console.log(result))
    .catch(error => console.log(error));

fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(res => res.json())
    .then(data => console.log(data.name));