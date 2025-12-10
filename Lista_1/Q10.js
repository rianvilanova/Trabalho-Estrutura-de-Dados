function evaluateExpression(expression) {
    const values = [];
    const ops = [];

    const precedence = (op) => {
        if (op === '+' || op === '-') return 1;
        if (op === '*' || op === '/') return 2;
        return 0;
    };

    const applyOp = () => {
        const val2 = values.pop();
        const val1 = values.pop();
        const op = ops.pop();
        
        switch (op) {
            case '+': values.push(val1 + val2); break;
            case '-': values.push(val1 - val2); break;
            case '*': values.push(val1 * val2); break;
            case '/': values.push(Math.floor(val1 / val2)); break;
        }
    };

    const tokens = expression.match(/\d+|[+*/()-]/g);

    for (let token of tokens) {
        if (!isNaN(token)) {
            values.push(parseInt(token));
        } else if (token === "(") {
            ops.push(token);
        } else if (token === ")") {
            while (ops.length > 0 && ops[ops.length - 1] !== "(") {
                applyOp();
            }
            ops.pop(); 
        } else {
            while (ops.length > 0 && precedence(ops[ops.length - 1]) >= precedence(token)) {
                applyOp();
            }
            ops.push(token);
        }
    }

    while (ops.length > 0) {
        applyOp();
    }

    return values[0];
}

console.log(evaluateExpression("3 + 5 * 2")); 
console.log(evaluateExpression("(10 + 20) / 2"));