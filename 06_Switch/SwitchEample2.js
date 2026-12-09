// QA, Stage, Dev, Prod

let ENV = "Prod";

switch (ENV) {
    case "QA":
        console.log("QA Environment.....");
        break;

    case "Stage":
        console.log("Stage Environment.....");
        break;

    case "Dev":
        console.log("Dev Environment.....");
        break;

    case "Prod":
        console.log("Prod Environment.....");
        break;

    default:
        console.log("Invalid Environmnet...");
}

