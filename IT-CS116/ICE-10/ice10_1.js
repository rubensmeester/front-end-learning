function checkForS() {

    var userName = prompt("Enter your name"); 

    var firstChar = userName.charAt(0);
    
    if (!userName) {
        document.getElementById("output").innerHTML = "Please enter a valid Username";
        return;
    }
    
    if (firstChar === "S") {
        document.getElementById("output").innerHTML = "Username: " + userName;
    } else {
        document.getElementById("output").innerHTML =
            "Username needs to start with an uppercase S to be displayed";
    }


};