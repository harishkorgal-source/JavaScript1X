function greet(name, callback) {
    console.log("hello " + name);
    callback();
}

//Arrow ananomus
greet("Harish", () => {
    console.log("Welcome....")
})