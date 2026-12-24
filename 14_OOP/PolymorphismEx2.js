//Ex for Method Overriding

class Parent {
    display() {
        console.log("Parent...")
    }
}

class Child extends Parent {
    display() {
        console.log("Child...")
    }
}

new Child().display();