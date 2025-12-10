class Node {
    constructor(element, next = null) {
        this.element = element;
        this.next = next;
    }
}

class DoublyNode {
    constructor(element, prev = null, next = null) {
        this.element = element;
        this.prev = prev;
        this.next = next;
    }
}

class CircularQueue {
    constructor(size) {
        this.data = new Array(size);
        this.size = size;
        this.head = -1;
        this.tail = -1;
    }

    enqueue(element) {
        if ((this.tail + 1) % this.size === this.head) return false; 
        if (this.head === -1) this.head = 0;
        this.tail = (this.tail + 1) % this.size;
        this.data[this.tail] = element;
        return true;
    }

    dequeue() {
        if (this.head === -1) return null;
        const val = this.data[this.head];
        if (this.head === this.tail) {
            this.head = -1;
            this.tail = -1;
        } else {
            this.head = (this.head + 1) % this.size;
        }
        return val;
    }
}