function findPenultimate(head) {
    if (!head || !head.next) {
        return null;
    }

    let current = head;
    while (current.next.next !== null) {
        current = current.next;
    }

    return current;
}