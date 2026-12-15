
document.getElementById("myForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let dept = document.getElementById("dept").value;

    document.getElementById("result").innerHTML =
        "Registration Successful!<br>" +
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Department: " + dept;
});
