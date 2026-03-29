// External JavaScript File to Accompany the helloworld9.html Page File

   var message = "Hello World ... ";
   message += "Hello Yourself!";
   var space = "                     ";    // See http://www.w3schools.com/jsref/jsref_replace.asp for info about .replace()
   space = space.replace(/ /g, "\u00A0"); // Using global replace to swap all instances of whitespace with Unicode \u00A0 "no break space"
   var position = -10; // Change this number to effect scroll behavior, e,g, 0
   
   function scroller(){
        var newtext = message.substring(position, message.length)+
        space + message.substring(0, position);
        var hw = document.getElementById("helloworld");
        hw.firstChild.nodeValue = newtext;
        position++;
        if (position > message.length){position = -10;} // Change this number to effect scroll behavior, e,g, 0
        window.setTimeout("scroller()", 100); // Change this number to effect scroll speed, e,g, 100, 200, 300, 400
   }