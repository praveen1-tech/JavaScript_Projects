const BASE_URL = "https://open.er-api.com/v6/latest/USD";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn=document.querySelector("#btn");
const result=document.querySelector("#result");

function updateExchaneRate() {
    for (select of dropdowns) {
        for (code in countryList) {
            let newOption = document.createElement("option");
            newOption.innerText = code
            newOption.value = code;
            select.append(newOption);
            if (select.name === 'from' && code === 'USD') {
                newOption.selected = "USD"
            }
            if (select.name === 'to' && code === 'INR') {
                newOption.selected = "INR"
            }
        }
        select.addEventListener("change", (event) => {
            updateFlag(event.target);
        })
    }
    
}

function updateFlag(element) {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

async function convertCurrency(){
    const amt = document.getElementById('amount');
    const fromCode =document.querySelector("#from");
    const toCode =document.querySelector("#to");
    let amount=parseFloat(amt.value);
    if(amount <= 0) {
        amt.value=1;
        amt.innerText='1';
    }
    fetch(BASE_URL).then((response)=>{
        return response.json();
    }).then((data)=>{
        rateTo = data.rates[toCode.value];
        rateFrom =data.rates[fromCode.value];
        total = (amount/rateFrom)*rateTo;
        result.innerText = `${amt.value} ${fromCode.value} = ${total} ${toCode.value}.`;
    })
}
btn.addEventListener('click',(event)=>{
    event.preventDefault();
    convertCurrency();
})
window.addEventListener('load',()=>{
    updateExchaneRate();
});