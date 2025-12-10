function concatenateLists(headL, headM) {
    if (headL === null) return headM;
    if (headM === null) return headL;

    let current = headL;
    while (current.next !== null) {
        current = current.next;
    }

    current.next = headM;

    return headL;
}