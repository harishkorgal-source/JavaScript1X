//Normal function
function greet1(name1) {
    console.log(name1);
}

greet1("Harish");

//Function as an expression (stored in variable - let or const)
const greet2 = function (name2) {
    console.log(name2);
}

greet2("Hello...");

//Example2
const greet3 = function (a, b) {
    return a + b;
}
console.log(greet3(50, 40));