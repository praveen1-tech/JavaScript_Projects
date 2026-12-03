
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

// transforms selected text
function transformSelectedText(transform){
    const editor=document.getElementById('textarea1');
    let start=editor.selectionStart;
    let end=editor.selectionEnd;

    if(start == end) return; // nothing selected

    // extract the selected text
    let selectedText=editor.value.slice(start,end);
    let transformedText=transform(selectedText);

    // reflect change in text editor
    editor.setRangeText(transformedText,start,end,"select");
    editor.focus();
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
    transformSelectedText((text) => text.toUpperCase());
}

// transform Text to lowerCase
function transformToLowerCase() {
    transformSelectedText((text) => text.toLowerCase());
}

// capitalizes the text
function transformToCapitalize() {
        transformSelectedText(text => {
        text=text.replace(/(\p{L})(\p{L}*)/gu, (_, first, rest) =>
            first.toUpperCase() + rest.toLowerCase() );
        console.log(text);
        return text;
     });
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