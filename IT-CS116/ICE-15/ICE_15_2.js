setTimeout(function() {

let stayOnPage = confirm("Do you want to stay on this page?");

if(!stayOnPage){
    window.location.href = "https://www.google.com";
}
}, 2000);