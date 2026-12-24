class Animal {
    
    constructor(name) {
        this.name = name;
    }

}

class Dog extends Animal {

    constructor(name) {
        super(name);
    }

    display() {
        console.log(this.name);
    }
}

const d = new Dog("Django..");
d.display();