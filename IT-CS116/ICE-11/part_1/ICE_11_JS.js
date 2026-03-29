function convertTemp(){

    var temp = document.getElementById("tempText").value;

    if(isNaN(temp) || temp === ""){
        document.getElementById("resultText").innerHTML = "Please enter a valid number";
        return;
    }

    temp = Number(temp);

    var fahrenheit = document.getElementById("tempF").checked;
    var celsius = document.getElementById("tempC").checked;

    var result;

    if(fahrenheit){
        result = (temp - 32) * 5/9;

        document.getElementById("resultText").innerHTML = temp + "°F = " + result.toFixed(2) + "°C";

    }
    else if(celsius){
        result = (temp * 9/5) + 32;
        document.getElementById("resultText").innerHTML = temp + "°C = " + result.toFixed(2) + "°F";
    }
    else{
        document.getElementById("resultText").innerHTML = "Please select Fahrenheit or Celsius"; 
    
    }


}

function vegFeedback(){
    var tom = document.getElementById("tomato").checked;
    var bee = document.getElementById("beet").checked;
    var carr = document.getElementById("carrot").checked;
    var pot = document.getElementById("potato").checked;

    var feedback;

    if(tom){
        feedback = "Tomatoes are technically fruits, but they are commonly used as vegetables in cooking.";

    } else if(bee){
        feedback = "Beets are a root vegetable known for their deep red color and earthy flavor.";
    } else if(carr){
        feedback = "Carrots are a popular root vegetable that come in various colors, including orange, purple, and yellow.";
    } else if(pot){
        feedback = "Potatoes are a starchy tuber that can be prepared in many ways, such as mashed, fried, or baked.";
    } else {
        feedback = "Please select a vegetable to get feedback.";
    }

    document.getElementById("resultText").innerHTML = feedback;



}   

function convertCurrency() {

    const usd = (document.getElementById("usdAmount").value);
    let currencyValue = null;

    if (document.getElementById("rubles").checked) {
        currencyValue = "rubles";
    }
    else if (document.getElementById("euro").checked) {
        currencyValue = "euro";
    }
    else if (document.getElementById("yen").checked) {
        currencyValue = "yen";
    }

    if (currencyValue === null) {
        document.getElementById("result").innerHTML = "Please select a currency option.";
        return;
    }

    if (isNaN(usd) || usd <= 0) {
        document.getElementById("result").innerHTML = "Please enter a valid currency amount.";
        return;
    }

    let rate;
    let currencyName;

    if (currencyValue === "rubles") {
        rate = 76.88;
        currencyName = "Russian Rubles";
    }
    else if (currencyValue === "euro") {
        rate = 0.85;
        currencyName = "Euros";
    }
    else if (currencyValue === "yen") {
        rate = 156.10;
        currencyName = "Japanese Yen";
    }

    const converted = usd * rate;

    document.getElementById("result").innerHTML = usd + " USD = " + converted.toFixed(2) + " " + currencyName;
}


function twoWayConvertCurrency() {

    const amount = (document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("result").innerHTML = "Please enter a valid amount.";
        return;
    }

    const from = document.querySelector('input[name="fromCurrency"]:checked');
    const to = document.querySelector('input[name="toCurrency"]:checked');

    if (!from || !to) {
        document.getElementById("result").innerHTML = "Please select both currencies.";
        return;
    }

    if (from.value === to.value) {
        document.getElementById("result").innerHTML = "Cannot convert to the same currency.";
        return;
    }

    let rates = {
        usd: 1,
        rubles: 76.88,
        euro: 0.85,
        yen: 156.10
    };

    let amountInUSD = amount / rates[from.value];

    let finalAmount = amountInUSD * rates[to.value];

    document.getElementById("result").innerHTML = amount + " " + from.value + " = " + finalAmount.toFixed(2) +" " + to.value;
}