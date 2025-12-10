function splitPositiveNegative(head) {
    let posHead = null, posTail = null;
    let negHead = null, negTail = null;
    let current = head;

    while (current) {
        const newNode = new Node(current.element);

        if (current.element >= 0) {
            if (!posHead) {
                posHead = newNode;
                posTail = newNode;
            } else {
                posTail.next = newNode;
                posTail = newNode;
            }
        } else {
            if (!negHead) {
                negHead = newNode;
                negTail = newNode;
            } else {
                negTail.next = newNode;
                negTail = newNode;
            }
        }
        current = current.next;
    }

    return { positive: posHead, negative: negHead };
}

const mixedList = new Node(10, new Node(-5, new Node(20, new Node(-3, new Node(7)))));

const result = splitPositiveNegative(mixedList);

console.log("Positivos:");
printList(result.positive);

console.log("Negativos:");
printList(result.negative);