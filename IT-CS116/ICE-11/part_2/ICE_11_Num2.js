function cart() {

    let total = 0;

    if (document.getElementById("qi35").checked) {
        total = total + parseFloat(document.getElementById("qi35").value);
    }

    if (document.getElementById("gt2Driver").checked) {
        total = total + parseFloat(document.getElementById("gt2Driver").value);
    }

    if (document.getElementById("g440Driver").checked) {
        total = total + parseFloat(document.getElementById("g440Driver").value);
    }

    if (document.getElementById("p790").checked) {
        total = total + parseFloat(document.getElementById("p790").value);
    }

    if (document.getElementById("t100").checked) {
        total = total + parseFloat(document.getElementById("t100").value);
    }

    if (document.getElementById("elyte").checked) {
        total = total + parseFloat(document.getElementById("elyte").value);
    }

    if (document.getElementById("mg4").checked) {
        total = total + parseFloat(document.getElementById("mg4").value);
    }

    if (document.getElementById("sm10").checked) {
        total = total + parseFloat(document.getElementById("sm10").value);
    }

    if (document.getElementById("rtx").checked) {
        total = total + parseFloat(document.getElementById("rtx").value);
    }

    if (document.getElementById("spyder").checked) {
        total = total + parseFloat(document.getElementById("spyder").value);
    }

    if (document.getElementById("phantom5").checked) {
        total = total + parseFloat(document.getElementById("phantom5").value);
    }

    if (document.getElementById("jailbird").checked) {
        total = total + parseFloat(document.getElementById("jailbird").value);
    }

    document.getElementById("result").innerHTML = "Your total is: $" + total.toFixed(2);
}


function convertMultiple() {

    let usd = parseFloat(document.getElementById("usdAmount").value);
    let resultText = "";

    if (isNaN(usd) || usd <= 0) {
        document.getElementById("result").innerHTML =
            "Please enter a valid dollar amount.";
        return;
    }

    let rubleRate = 76.88;
    let francRate = 5.50;
    let yenRate = 156.10;

    if (document.getElementById("usd").checked) {
        resultText += usd.toFixed(2) + " US Dollars<br>";
    }

    if (document.getElementById("rubles").checked) {
        let rubles = usd * rubleRate;
        resultText += rubles.toFixed(2) + " Rubles<br>";
    }

    if (document.getElementById("francs").checked) {
        let francs = usd * francRate;
        resultText += francs.toFixed(2) + " Francs<br>";
    }

    if (document.getElementById("yen").checked) {
        let yen = usd * yenRate;
        resultText += yen.toFixed(2) + " Yen<br>";
    }

    if (resultText === "") {
        resultText = "Please select at least one currency.";
    }

    document.getElementById("result").innerHTML = resultText;
}