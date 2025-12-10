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

function transfer(S, T) {
    while (!S.isEmpty()) {
        T.push(S.pop());
    }
}

const S = new ArrayStack();
const T = new ArrayStack();

S.push(10);
S.push(20);
S.push(30);

console.log("S:");
S.print();
console.log("T:");
T.print();

transfer(S, T);

console.log("S:");
S.print();
console.log("T:");
T.print();