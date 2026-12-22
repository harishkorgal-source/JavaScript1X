class Car {
    constructor(brand, color) {
        this.brand = brand;
        this.color = color;
    }

    start() {
        console.log(this.brand + " Started");
    }
}

//In Java - Car c1 = new Car();

//In JS
const car1 = new Car('BMW', 'Black');

const car2 = new Car('Swift', 'White');

car1.start();
car2.start();