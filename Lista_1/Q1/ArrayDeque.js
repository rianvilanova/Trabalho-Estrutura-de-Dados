class ArrayDeque {
    constructor() {
        this.data = [];
    }

    size() {
        return this.data.length;
    }

    isEmpty() {
        return this.data.length === 0;
    }

    addFirst(element) {
        this.data.unshift(element);
    }

    addLast(element) {
        this.data.push(element);
    }

    deleteFirst() {
        if (this.isEmpty()) {
            throw new Error("Deque vazio.");
        }
        return this.data.shift();
    }

    deleteLast() {
        if (this.isEmpty()) {
            throw new Error("Deque vazio.");
        }
        return this.data.pop();
    }

    first() {
        if (this.isEmpty()) {
            throw new Error("Deque vazio.");
        }
        return this.data[0];
    }

    last() {
        if (this.isEmpty()) {
            throw new Error("Deque vazio.");
        }
        return this.data[this.data.length - 1];
    }
}