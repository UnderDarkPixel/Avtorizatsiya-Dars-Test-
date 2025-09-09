function Login(event) {

    event.preventDefault();

    let firstname = document.getElementById("firstname").value;
    let lastname = document.getElementById("lastname").value;
    let age = document.getElementById("age").value;

    if(firstname == "ABX" && lastname == "ABY" && age == 15) {
        alert("Xush kelibsiz!");
        window.location.href = "../security.html";
    }
    else {
        window.location.href = "../reCaptcha.html";
    }

}