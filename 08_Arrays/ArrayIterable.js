let tests = ["login", "checkout", "search"];

//Regular for loop
for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);
}

// for of loop
for (let value of tests) {
    console.log(value);
}

// for each loop
tests.forEach((value) => {
    console.log(value)
})