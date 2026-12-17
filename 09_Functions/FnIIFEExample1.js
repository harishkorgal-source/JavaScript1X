const person = () => ({
    name: "Harish",
    age: 33
})

console.log(person());

//IIFE
(function () {
    console.log('Hello...')
})();