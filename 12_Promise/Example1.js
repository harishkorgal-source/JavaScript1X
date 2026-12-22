const promise = new Promise((resolve, reject) => {
    let succes = true;

    if (succes) {
        resolve("Payment success")
    } else {
        reject("Payment failed")
    }
});

promise.then(result => console.log(result))
    .catch(error => console.log(error));