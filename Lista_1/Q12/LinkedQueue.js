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

class LinkedQueue {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (!this.tail) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
    }

    dequeue() {
        if (!this.head) return null;
        const val = this.head.element;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        return val;
    }
}