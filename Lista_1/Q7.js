class ArrayDeque {
    constructor() {
        this.data = [];
    }

    addFirst(element) {
        this.data.unshift(element);
    }

    addLast(element) {
        this.data.push(element);
    }

    deleteFirst() {
        return this.data.shift();
    }

    deleteLast() {
        return this.data.pop();
    }

    first() {
        return this.data[0];
    }

    last() {
        return this.data[this.data.length - 1];
    }

    back() {
        return this.last();
    }

    print() {
        console.log(this.data);
    }
}

const deque = new ArrayDeque();

deque.addFirst(4);
deque.addLast(8);
deque.addLast(9);
deque.addFirst(5);
deque.back();
deque.deleteFirst();
deque.deleteLast();
deque.addLast(7);
deque.first();
deque.last();
deque.addLast(6);
deque.deleteFirst();
deque.deleteFirst();

deque.print();