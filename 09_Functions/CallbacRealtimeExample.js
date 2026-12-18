function reserveTable(noOfPerson, callback) {
    console.log("Welcome to Restaurant...");
    console.log("Book table for " + noOfPerson);
    callback();
}

function informWhenTableReady() {
    console.log("Table is ready...")
}

reserveTable(5, informWhenTableReady);