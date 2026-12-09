// clear the text from input field
function clearContent() {
    document.getElementById("input").value = "";
}

// removes last character from the input field
function backSpace(){
    let input=document.getElementById("input");
    input.value=input.value.slice(0,-1);
}

function addDecimal(){
    let input=document.getElementById('input');
    if(!input.value.includes('.')){
        input.value+='.';
    }
}
