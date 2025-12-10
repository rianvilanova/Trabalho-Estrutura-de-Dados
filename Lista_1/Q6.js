class ArrayQueue {
    constructor() {
        this.data = [];
    }

    enqueue(element) {
        this.data.push(element);
    }

    dequeue() {
        if (this.data.length === 0) return null;
        return this.data.shift();
    }

    print() {
        console.log(this.data);
    }
}

const queue = new ArrayQueue();

queue.enqueue(5);
queue.enqueue(3);
queue.dequeue();
queue.enqueue(2);
queue.enqueue(8);
queue.dequeue();
queue.dequeue();
queue.enqueue(9);
queue.enqueue(1);
queue.dequeue();
queue.enqueue(7);
queue.enqueue(6);
queue.dequeue();
queue.dequeue();
queue.enqueue(4);
queue.dequeue();
queue.dequeue();

queue.print();