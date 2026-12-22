const person = {
    name: "Harish",
    age: 33,
    city: 'Bangalore'
};

console.log(person);

//For in loop
for (let key in person) {
    console.log(key, ":", person[key]);
}

//key - name , key - age