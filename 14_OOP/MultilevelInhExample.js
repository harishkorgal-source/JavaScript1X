class GrandFather {
    grandFaterProperties() {
        console.log("Grand father properties....")
    }
}

class Father extends GrandFather {
    faterProperties() {
        console.log("Father properties....")
    }
}

class Child extends Father {
    childProperties() {
        console.log("Child properties....")
    }
}

const child = new Child();
child.childProperties();
child.faterProperties();
child.grandFaterProperties();