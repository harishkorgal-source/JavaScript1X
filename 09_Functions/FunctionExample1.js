// Without functions - repeated logic
let score1 = 50;

// put a condition to verify if socre >= 45 , Pass, Fail
//Normal if condions
if (score1 >= 45) {
    console.log("Pass");
} else {
    console.log("Fail")
}

//Terniary 

let result1 = score1 >= 45 ? "Pass" : "Fail";


let score2 = 40;

if (score2 >= 45) {
    console.log("Pass");
} else {
    console.log("Fail")
}

let result2 = score2 >= 45 ? "Pass" : "Fail";

//With function - write once, reuse 
function getResult(score) {
    let result = score >= 45 ? "Pass" : "Fail";
    console.log(result)
}

getResult(50);

getResult(40);
