function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function wish() {
    console.log("Good morning...")
}

function wish2() {
    console.log("Good afternoon...")
}

greet("Harish", wish2);