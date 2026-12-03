
// function counts characters without spaces
function countCharacters(str){
    let count=0;
    for(let ch of str){
        if(ch === " " || ch === '\n' || ch=== '\t' ) continue;
        count++;
    }
    document.getElementById('count').innerText=count+" characters";
}

// count number of words in input
function countWords(words){
    return words.length;
}

// transform text into bold
function transformToBold() {
    document.getElementById("textarea1")
        .style.fontWeight = "bold";
}

// transform text to italic style
function transformToItalic() {
    document.getElementById("textarea1")
        .style.fontStyle = "italic";
}

// align content to left side, it is default alignment
function alignLeft() {
    document.getElementById("textarea1")
        .style.textAlign = "left";
}

// align content to center of the texteditor
function alignCenter() {
    document.getElementById("textarea1")
        .style.textAlign = "center";
}

// align content to right side
function alignRight() {
    document.getElementById("textarea1")
        .style.textAlign = "right";
}

// transform text to Uppercase
function transformToUpperCase() {
    document.getElementById("textarea1")
        .style.textTransform = "uppercase";
}

// transform Text to lowerCase
function transformToLowerCase() {
    document.getElementById("textarea1")
        .style.textTransform = "lowercase";
}

// capitalizes the text
function transformToCapitalize() {
    document.getElementById("textarea1")
        .style.textTransform = "capitalize";
}

/* clear content from `text area` 
by changing all the propertiess to default */
function clearTextArea() {
    document.getElementById("textarea1")
        .style.fontWeight = "normal";
    document.getElementById("textarea1")
        .style.textAlign = "left";
    document.getElementById("textarea1")
        .style.fontStyle = "normal";
    document.getElementById("textarea1")
        .style.textTransform = "capitalize";
    document.getElementById("textarea1")
        .value = "";
}