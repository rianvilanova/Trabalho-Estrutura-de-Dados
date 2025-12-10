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

class LinkedStack {
    constructor() {
        this.head = null;
        this.count = 0;
    }

    push(element) {
        this.head = new Node(element, this.head);
        this.count++;
    }

    pop() {
        if (!this.head) return null;
        const val = this.head.element;
        this.head = this.head.next;
        this.count--;
        return val;
    }
}