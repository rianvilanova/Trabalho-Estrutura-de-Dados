function reverseRecursive(head) {
    if (!head || !head.next) {
        return head;
    }

    const newHead = reverseRecursive(head.next);
    
    head.next.next = head;
    head.next = null;
    
    return newHead;
}

function printList(head) {
    let current = head;
    const result = [];
    while (current) {
        result.push(current.element);
        current = current.next;
    }
    console.log(result);
}

const head = new Node(1, new Node(2, new Node(3, new Node(4))));
console.log("Original:");
printList(head);

const newHead = reverseRecursive(head);
console.log("Invertida:");
printList(newHead);