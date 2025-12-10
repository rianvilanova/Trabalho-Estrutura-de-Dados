class ArrayStack {
    constructor() {
        this.data = [];
    }

    isEmpty() {
        return this.data.length === 0;
    }

    push(element) {
        this.data.push(element);
    }

    pop() {
        return this.data.pop();
    }

    print() {
        console.log(this.data);
    }
}

function recursiveEmpty(stack) {
    if (stack.isEmpty()) {
        return;
    }
    stack.pop();
    recursiveEmpty(stack);
}

const stack4 = new ArrayStack();
stack4.push(1);
stack4.push(2);
stack4.push(3);

console.log("Antes:");
stack4.print();

recursiveEmpty(stack4);

console.log("Depois:");
stack4.print();