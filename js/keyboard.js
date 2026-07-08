document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendNumber(key);
        return;
    }

    // Decimal
    if (key === ".") {
        appendNumber(".");
        return;
    }

    switch (key) {

        case "+":
            chooseOperator("+");
            break;

        case "-":
            chooseOperator("−");
            break;

        case "*":
            chooseOperator("×");
            break;

        case "/":
            event.preventDefault();
            chooseOperator("÷");
            break;

        case "Enter":
            event.preventDefault();
            calculate();
            break;

        case "Backspace":
            deleteNumber();
            break;

        case "Escape":
            clearCalculator();
            break;
    }

});