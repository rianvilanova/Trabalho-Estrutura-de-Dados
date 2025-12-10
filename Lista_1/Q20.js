class DoublyNode {
    constructor(element, prev = null, next = null) {
        this.element = element;
        this.prev = prev;
        this.next = next;
    }
}

class DoublyLinkedList {
    constructor() {
        this.header = new DoublyNode(null);
        this.trailer = new DoublyNode(null);
        this.header.next = this.trailer;
        this.trailer.prev = this.header;
        this.size = 0;
    }

    addLast(element) {
        let last = this.trailer.prev;
        let newNode = new DoublyNode(element, last, this.trailer);
        last.next = newNode;
        this.trailer.prev = newNode;
        this.size++;
    }

    print() {
        let current = this.header.next;
        let result = [];
        while (current !== this.trailer) {
            result.push(current.element);
            current = current.next;
        }
        console.log(result);
    }

    reverse() {
        let current = this.header;
        let temp = null;

        while (current !== null) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev; 
        }

        if (temp !== null) {
            let oldHeader = this.header;
            this.header = this.trailer;
            this.trailer = oldHeader;
        }
    }
}

const list = new DoublyLinkedList();
list.addLast(1);
list.addLast(2);
list.addLast(3);
list.addLast(4);

list.print();
list.reverse();
list.print();