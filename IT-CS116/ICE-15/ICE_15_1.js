let mywinWidth = 800;

if(window.innerWidth){
    mywinWidth = window.innerWidth;
} else if(document.body && document.body.clientWidth){
    mywinWidth = document.body.clientWidth;
}

if(mywinWidth > 1000){
    window.location.href = "http://www.google.com";
} else{
   window.location.href = "http://www.bing.com";
}

//testing if the window width is in between 1440px or
// 1000px so it stays on the current page, otherwise it will redirect to google or bing
// if(mywinWidth > 1440){
//     window.location.href = "http://www.google.com";
// } else if(mywinWidth <1000){
//    window.location.href = "http://www.bing.com";
// }