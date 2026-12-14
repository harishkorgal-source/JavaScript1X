//Normal function
function add(a, b) {
    return a + b;
}

//Arrow function
const add1 = (a, b) => {
    return a + b;
}

//Example1 : Bassic arrow function
const greet = () => {
    console.log("Hi good morning...")
}
greet();

//Example2 : Arrow function with Parameters
const greet1 = (name) => {
    console.log("Hello " + name);
}
greet1("Harish");

//Example3 : Arrow function with return value
const multiply = (x, y, z) => {
    return x * y * z;
}
console.log(multiply(10, 20, 30));
