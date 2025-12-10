function isOperator(c) {
    return ['+', '-', '*', '/', '^'].includes(c);
}

function prefixToInfix(prefix) {
    const stack = [];
    const length = prefix.length;

    for (let i = length - 1; i >= 0; i--) {
        let char = prefix[i];
        if (isOperator(char)) {
            let op1 = stack.pop();
            let op2 = stack.pop();
            let temp = "(" + op1 + char + op2 + ")";
            stack.push(temp);
        } else {
            stack.push(char + "");
        }
    }
    return stack.pop();
}

function prefixToPostfix(prefix) {
    const stack = [];
    const length = prefix.length;

    for (let i = length - 1; i >= 0; i--) {
        let char = prefix[i];
        if (isOperator(char)) {
            let op1 = stack.pop();
            let op2 = stack.pop();
            let temp = op1 + op2 + char;
            stack.push(temp);
        } else {
            stack.push(char + "");
        }
    }
    return stack.pop();
}

const prefixExp = "*+AB-CD"; 
console.log("Prefixa:", prefixExp);
console.log("Infixa:", prefixToInfix(prefixExp));
console.log("Pós-fixada:", prefixToPostfix(prefixExp));