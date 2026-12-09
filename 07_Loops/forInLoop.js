let students = {
    name: 'Harish',
    phoneNuber: 8904117806,
    address: 'Bangalore'
};

for (const student in students) {
    console.log(student);
}

for (const student in students) {
    console.log(student + ":" + students[student]);
}