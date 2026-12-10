//With argument and with return value (Most important)

function add(a, b) {
    return a + b;
}

//Option1
let c = add(10, 20);
console.log(c);

//Option2
console.log(add(2, 4));


//Example2
//To Print Hello + namess
function printNames(name) {
    return "Hello " + name;
}

console.log(printNames("Harish"));

//Example3
//To Print Hello + namess using literal
function printNames(name) {
    return `Hello, ${name}`;
}

console.log(printNames("Harish Korgal"));