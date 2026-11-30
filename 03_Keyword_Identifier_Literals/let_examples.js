//Example1
let x = 10;     //Global scope
console.log(x);

//Example2
function printDetails() {
    let x = 100;
    console.log(x);

    if (true) {
        let x = 200;            //Blocked scope
        console.log(x);
    }
    console.log("Latest x ->" + x);
}

printDetails();