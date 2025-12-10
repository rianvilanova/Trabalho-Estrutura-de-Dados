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

    removeDuplicates() {
        let current = this.header.next;
        let seen = new Set();

        while (current !== this.trailer) {
            if (seen.has(current.element)) {
                let predecessor = current.prev;
                let successor = current.next;
                
                predecessor.next = successor;
                successor.prev = predecessor;
                
                this.size--;
            } else {
                seen.add(current.element);
            }
            current = current.next;
        }
    }
}

const list = new DoublyLinkedList();
list.addLast(10);
list.addLast(20);
list.addLast(10);
list.addLast(30);
list.addLast(20);

list.print();
list.removeDuplicates();
list.print();