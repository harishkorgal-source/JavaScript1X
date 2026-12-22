//Nested object
const employee = {
    id: 100,
    name: "Vamsi",

    address: {
        city: 'Bangalore',
        state: "Karnataka"
    }
};

console.log(employee.address.state);