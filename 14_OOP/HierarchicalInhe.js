class Father {
    fatherProperties() {
        console.log("Fater Properties...")
    }
}

class Child1 extends Father {
    child1Prop() {
        console.log("Child1....")
    }
}

class Child2 extends Father {
    child2Prop() {
        console.log("Child2....")
    }
}

class Child3 extends Father {
    child3Prop() {
        console.log("Child3....")
    }
}

const c1 = new Child1();
c1.fatherProperties();
c1.child1Prop();