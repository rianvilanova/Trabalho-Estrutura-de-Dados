function countNodes(node) {
    if (node === null) {
        return 0;
    }
    return 1 + countNodes(node.next);
}