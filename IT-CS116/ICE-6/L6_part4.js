"use strict";

$(document).ready(function() { /* when the document is fully loaded, perform a function */
    
    /* when addNumbers is pressed, perform a function */
	$("#compareBtn").click(function() {
        /* Define the variables num1 and num2 */
        var num1 = document.getElementById("num1").value;
		var num2 = document.getElementById("num2").value;

        /* Assign the values of the input text of number1 and number2 */

		var number1 = Number(num1);
		var number2 = Number(num2);
	    /* Define the variables num3  */
        
        var num3;
		/* Compare the numeric values of num1 and num2.  Set num3 to the greater value. */
		
		if (isNaN(number1) || isNaN(number2)) {
			num3 = "Error: Please enter valid numbers";
			} else if (number1 === number2) {
			num3 = "The numbers are the same"; 
			} else if (number1 > number2) {
			num3 = number1; 
			} else {
			num3 = number2; 
			}
			
	    /* Set the value of number3 text box to the result. */
		document.getElementById("num3").value = num3;
        
	});
});