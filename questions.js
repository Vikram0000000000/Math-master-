// Mock AI Generator Function - Strictly Topic-Based
function getNewQuestion(topic, grade) {
    let qText, ans, hint, options = [];

    if (topic === 'tables') {
        // Tables 1 to 100
        let tableNum = Math.floor(Math.random() * 100) + 1;
        let multiplier = Math.floor(Math.random() * 10) + 1;
        ans = tableNum * multiplier;
        qText = `${tableNum} × ${multiplier} = ?`;
        hint = `Think of ${tableNum} added ${multiplier} times.`;
    } 
    else if (topic === 'addition') {
        let max = grade === 1 ? 20 : (grade === 3 ? 100 : 1000);
        let a = Math.floor(Math.random() * max);
        let b = Math.floor(Math.random() * max);
        ans = a + b;
        qText = `${a} + ${b} = ?`;
        hint = "Add the numbers together.";
    }
    else if (topic === 'subtraction') {
        let max = grade === 1 ? 20 : 100;
        let a = Math.floor(Math.random() * max) + 10;
        let b = Math.floor(Math.random() * a); // Ensures no negative answers
        ans = a - b;
        qText = `${a} - ${b} = ?`;
        hint = "Take the second number away from the first.";
    }
    else if (topic === 'multiplication') {
        let max = grade === 1 ? 10 : 20;
        let a = Math.floor(Math.random() * max) + 2;
        let b = Math.floor(Math.random() * 10) + 1;
        ans = a * b;
        qText = `${a} × ${b} = ?`;
        hint = `This is ${a} groups of ${b}.`;
    }
    else if (topic === 'division') {
        let max = grade === 1 ? 5 : 10;
        let b = Math.floor(Math.random() * max) + 2;
        ans = Math.floor(Math.random() * 10) + 1;
        let a = ans * b; // Ensures no remainders
        qText = `${a} ÷ ${b} = ?`;
        hint = `How many times does ${b} fit into ${a}?`;
    }
    else if (topic === 'bodmas') {
        let a = Math.floor(Math.random() * 10) + 2;
        let b = Math.floor(Math.random() * 5) + 2;
        let c = Math.floor(Math.random() * 10) + 5;
        ans = (a * b) + c;
        qText = `${a} × ${b} + ${c} = ?`;
        hint = `Multiply ${a} × ${b} first, then add ${c}.`;
    }

    // Generate 3 unique wrong options
    while (options.length < 3) {
        let offset = Math.floor(Math.random() * 10) - 5;
        let wrong = ans + (offset === 0 ? 2 : offset);
        if (wrong !== ans && wrong >= 0 && !options.includes(wrong)) options.push(wrong);
    }
    options.push(ans);
    options.sort(() => Math.random() - 0.5);

    return { qText, options, ans, hint, topic, grade };
}
