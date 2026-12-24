class Animal {
    sound() {
        console.log("Animal Sound...");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Bark...");
    }
}

class Cat extends Animal {
    sound() {
        console.log("mewow..");
    }
}

const dog = new Dog();
dog.sound();

new Cat().sound();