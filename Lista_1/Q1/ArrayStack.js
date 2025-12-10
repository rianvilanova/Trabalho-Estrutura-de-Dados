class ArrayStack {
    constructor() {
        this.data = [];
    }

    size() {
        return this.data.length;
    }

    isEmpty() {
        return this.data.length === 0;
    }

    push(element) {
        this.data.push(element);
    }

    pop() {
        if (this.isEmpty()) {
            throw new Error("A pilha está vazia.");
        }
        return this.data.pop();
    }

    top() {
        if (this.isEmpty()) {
            throw new Error("A pilha está vazia.");
        }
        return this.data[this.data.length - 1];
    }
}