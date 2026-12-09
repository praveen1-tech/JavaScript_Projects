// clear the text from input field
function clearContent() {
    document.getElementById("input").value = "";
}

// removes last character from the input field
function backSpace(){
    let input=document.getElementById("input");
    input.value=input.value.slice(0,-1);
}

// Adds a value from any calculator key to the display.
function appendValue(value) {
    document.getElementById("input").value += value;
}

function addDecimal(){
    const input = document.getElementById("input");
    const currentNumber = input.value.split(/[+\-*/]/).pop();

    if (!currentNumber.includes(".")) {
        input.value += currentNumber === "" ? "0." : ".";
    }
}

// actual calculation of expression
function calculate(){
    let input=document.getElementById('input');
    let expression=input.value;
    try {
        expression = expression.replace(/sin\(/g, 'sin(' + Math.PI / 180 + '*');
        expression = expression.replace(/cos\(/g, 'cos(' + Math.PI / 180 + '*');
        expression = expression.replace(/tan\(/g, 'tan(' + Math.PI / 180 + '*');
        let res=math.evaluate(expression);
        input.value=res;
    } catch (error) {
        input.value='Invalid expression';
        //clears the input field after 2 seconds
        setTimeout(() => input.value="",2000);
    }
}
