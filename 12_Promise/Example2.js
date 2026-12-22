const promise = new Promise((resolve) => {

    setTimeout(() => {
        resolve("Date loaded")
    }, 2000);
});

promise.then(data => console.log(data));