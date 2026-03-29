function getAddress() {

    var emailAddress = prompt("Enter a valid email address"); 

    var validAt = emailAddress.indexOf("@");
    var validDot = emailAddress.indexOf(".");

    
    if (!emailAddress) {
        alert("Please enter a valid email address");
        return;
    }
    
    if (validAt !== -1 && validDot !== -1 ) {
        alert("Thank you for your email: " + emailAddress);
    } else {
        alert("Email needs to include both '@' and '.' characters. Please try again.");
    }
    


}