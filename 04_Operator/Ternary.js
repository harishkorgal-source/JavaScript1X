let age = 22;

if (age > 20) {
    console.log("ELIGIBLE TO VOTE")
} else {
    console.log("NOT ELIGIBLE TO VOTE")
}

const result = age > 20 ? "ELIGIBLE TO VOTE" : "NOT ELIGIBLE TO VOTE";
console.log(result);

let ENV = "Stagde";

const RUNNING_ENV = ENV == "Stage" ? "Stage" : "Default to QA";
console.log("Executing test cases in " + RUNNING_ENV);