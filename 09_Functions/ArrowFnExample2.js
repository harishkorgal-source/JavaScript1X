//Normal function
function add1(a, b) {
    return a + b;
}

//Funtion as expression
const add2 = function (a, b) {
    return a + b;
}

//Arrow function - Way1
const add3 = (a, b) => {
    return a + b;
}

//Arrow function - Way2 (Preferred when we have single line of statements)
const add4 = (a, b) => a + b;
console.log(add4(10, 20));

//Single arguments / parameters
const square = num => num * num;
console.log(square(5));

//No parameters
const printMessage = () => console.log("Welcome...");
printMessage();

//Retruning an object
const student1 = () => ({
    name: "Harish",
    age: 33
});

console.log(student1());