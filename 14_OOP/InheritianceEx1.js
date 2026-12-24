class Animal {
    eat() {
        console.log("Eating...")
    }
}

class Dog extends Animal {
    bark() {
        console.log("Barking...")
    }
}

const b = new Dog();
b.eat();
b.bark();