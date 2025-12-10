class SimpleStack {
    constructor() { this.items = []; }
    push(e) { this.items.push(e); }
    pop() { return this.items.pop(); }
    isEmpty() { return this.items.length === 0; }
}

class SimpleQueue {
    constructor() { this.items = []; }
    enqueue(e) { this.items.push(e); }
    dequeue() { return this.items.shift(); }
    isEmpty() { return this.items.length === 0; }
}

function checkPalindrome(text) {
    const stack = new SimpleStack();
    const queue = new SimpleQueue();
    const cleanText = text.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    for (let char of cleanText) {
        stack.push(char);
        queue.enqueue(char);
    }

    while (!stack.isEmpty()) {
        if (stack.pop() !== queue.dequeue()) {
            return false;
        }
    }
    return true;
}

console.log(checkPalindrome("Arara")); 
console.log(checkPalindrome("Estrutura"));