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

class LinkedDeque {
    constructor() {
        this.header = new DoublyNode(null);
        this.trailer = new DoublyNode(null);
        this.header.next = this.trailer;
        this.trailer.prev = this.header;
    }

    addFirst(e) {
        this.addBetween(e, this.header, this.header.next);
    }

    addLast(e) {
        this.addBetween(e, this.trailer.prev, this.trailer);
    }

    deleteFirst() {
        if (this.isEmpty()) return null;
        return this.remove(this.header.next);
    }

    deleteLast() {
        if (this.isEmpty()) return null;
        return this.remove(this.trailer.prev);
    }

    addBetween(e, predecessor, successor) {
        const newest = new DoublyNode(e, predecessor, successor);
        predecessor.next = newest;
        successor.prev = newest;
    }

    remove(node) {
        const predecessor = node.prev;
        const successor = node.next;
        predecessor.next = successor;
        successor.prev = predecessor;
        return node.element;
    }

    isEmpty() {
        return this.header.next === this.trailer;
    }
}