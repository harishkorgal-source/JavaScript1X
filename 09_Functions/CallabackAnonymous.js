function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

//Anonymous
greet("Harish", function () {
    console.log("Welcome....")
});