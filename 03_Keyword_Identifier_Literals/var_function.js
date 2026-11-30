//Eample 1

var a = 10;     //Global scope
console.log(a);

//Eample 2
function printDetails() {
    var x = 100;    //Local scope
    console.log(x);

    if (true) {
        var x = 200;            //Function scope
        console.log(x);
    }

    console.log("Latest x ->" + x);
}

printDetails();
