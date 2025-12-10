class Node {
    constructor(element, next = null) {
        this.element = element;
        this.next = next;
    }
}

function countCircularNodes(head) {
    if (!head) return 0;
    
    let count = 1;
    let current = head.next;
    
    while (current !== head) {
        count++;
        current = current.next;
    }
    
    return count;
}

const node1 = new Node(10);
const node2 = new Node(20);
const node3 = new Node(30);

node1.next = node2;
node2.next = node3;
node3.next = node1; 

console.log(countCircularNodes(node1));