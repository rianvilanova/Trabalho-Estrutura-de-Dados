function isBalanced(expression) {
    const stack = [];
    const open = "({[";
    const close = ")}]";
    
    for (let char of expression) {
        if (open.includes(char)) {
            stack.push(char);
        } else if (close.includes(char)) {
            if (stack.length === 0) return false;
            
            const top = stack.pop();
            const openIndex = open.indexOf(top);
            const closeIndex = close.indexOf(char);
            
            if (openIndex !== closeIndex) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}

console.log(isBalanced("(a + b) * (c - d)")); 
console.log(isBalanced("{ [ ( a + b ) ] }")); 
console.log(isBalanced("( a + b ]"));