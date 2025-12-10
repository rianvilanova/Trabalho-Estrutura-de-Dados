class ArrayQueue {
    constructor() {
        this.data = [];
    }

    size() {
        return this.data.length;
    }

    isEmpty() {
        return this.data.length === 0;
    }

    enqueue(element) {
        this.data.push(element);
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("A fila está vazia.");
        }
        return this.data.shift(); 
    }

    first() {
        if (this.isEmpty()) {
            throw new Error("A fila está vazia.");
        }
        return this.data[0];
    }
}