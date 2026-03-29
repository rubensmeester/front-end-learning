function getPhone() {

    var checkPhone = document.getElementById("phone").value;


    var toMatch = /^\d{3}-\d{3}-\d{4}$/;

    if(toMatch.test(checkPhone)){
        alert("Phone number has been validated");

    } else{
        alert("Phone number is invalid and needs to match valid formatting: XXX-XXX-XXXX");
    }
    


}