const BASE_URL = "https://api.exchangerate-api.com/v4/latest/";


const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

window.addEventListener("load",()=>{
      updateExchangeRate();
})

for (let select of dropdowns) {
    for (let currCode in countryList) {
        // console.log(currCode , countryList[currCode]);
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name == "from" && currCode == "USD") {
            newOption.selected = "selected";
        } if (select.name == "to" && currCode == "INR") { //in this we can also use elseif in place of if bcg it mean the same
            newOption.selected = "selected";
        }

        select.prepend(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target)
    })
}



const updateFlag = (element) => {
    //console.log(element);
    let currCode = element.value;
    //console.log(currCode)
    let countryCode = countryList[currCode];
    // console.log(countryCode);
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}




btn.addEventListener("click", (evt) => {//await ensures that the code waits for the response before proceeding.


    evt.preventDefault();
    updateExchangeRate();
});



const updateExchangeRate =async()=>{
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    let URL = `${BASE_URL}${fromCurr.value}`;
    let response = await fetch(URL);//Fetches exchange rate data from the API.
    //console.log(response)
    let data = await response.json();//Converts the API response into a JavaScript object (data).
    //This object contains exchange rates for multiple currencies.
    //console.log(data)
    //{
    //     "base": "USD",
    //     "date": "2025-03-24",
    //     "rates": {
    //         "EUR": 0.91,
    //         "GBP": 0.78,
    //         "INR": 83.27,
    //         "JPY": 151.12
    //     }rates is a key in the API response that contains exchange rate values for different currencies.
    // }  data.rates is an object inside data that holds exchange rates for multiple currencies
    let rate = data.rates[toCurr.value];
    console.log(rate);

    let finalAmount = amtVal * rate;//Calculates the converted amount by multiplying the input amount with the exchange rate.
    console.log(finalAmount);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;//Displays the final conversion result in the msg element.
   // toFixed(2) ensures the result is displayed with two decimal places.
}