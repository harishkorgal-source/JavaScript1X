function print(callback) {
    console.log("Am printing number 12234....")
    callback();
}

function stringPrint() {
    console.log("String is printing...")
}

print(stringPrint);