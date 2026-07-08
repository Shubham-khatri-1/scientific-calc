// =============================
// Select Elements
// =============================

const display = document.getElementById("display");

const historyDisplay = document.getElementById("history-display");

const buttons = document.querySelectorAll(".btn");

// =============================
// Calculator Variables
// =============================

let currentInput = "";

let firstNumber = "";

let secondNumber = "";

let operator = "";

let shouldResetDisplay = false;

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        const value = button.textContent;

        handleButton(value);

    });

});

function handleButton(value){

    if(!isNaN(value) || value === "."){

        appendNumber(value);

    }

    else if(

        value === "+" ||

        value === "−" ||

        value === "×" ||

        value === "÷"

    ){

        chooseOperator(value);

    }

    else if(value === "="){

        calculate();

    }

    else if(value === "AC"){

        clearCalculator();

    }

    else if(value === "⌫"){

        deleteNumber();

    }

}

function appendNumber(number){

    if(shouldResetDisplay){

        display.value = "";

        shouldResetDisplay = false;

    }

    if(display.value === "0"){

        display.value = number;

    }

    else{

        display.value += number;

    }

}

function chooseOperator(selectedOperator){

    firstNumber = display.value;

    operator = selectedOperator;

    shouldResetDisplay = true;

}

function calculate(){

    secondNumber = display.value;

    let answer = 0;

    switch(operator){

        case "+":

            answer = Number(firstNumber) + Number(secondNumber);

            break;

        case "−":

            answer = Number(firstNumber) - Number(secondNumber);

            break;

        case "×":

            answer = Number(firstNumber) * Number(secondNumber);

            break;

        case "÷":

            if(Number(secondNumber) === 0){

                display.value = "Error";

                return;

            }

            answer = Number(firstNumber) / Number(secondNumber);

            break;

    }

    historyDisplay.textContent =

        firstNumber +

        " " +

        operator +

        " " +

        secondNumber +

        " =";

    display.value = answer;

    shouldResetDisplay = true;

}

function clearCalculator(){

    display.value = "0";

    historyDisplay.textContent =

        "No calculations yet";

    firstNumber = "";

    secondNumber = "";

    operator = "";

}

function deleteNumber(){

    if(display.value.length > 1){

        display.value =

            display.value.slice(0,-1);

    }

    else{

        display.value = "0";

    }

}