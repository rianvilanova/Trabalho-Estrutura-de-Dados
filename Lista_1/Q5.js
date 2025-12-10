function reverseList(list) {
    const stack = new ArrayStack();
    const result = [];

    for (let i = 0; i < list.length; i++) {
        stack.push(list[i]);
    }

    while (!stack.isEmpty()) {
        result.push(stack.pop());
    }

    return result;
}

const myList = [1, 2, 3, 4, 5];
console.log("Lista Original:", myList);

const invertedList = reverseList(myList);
console.log("Lista Invertida:", invertedList);