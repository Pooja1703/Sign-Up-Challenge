
let email = document.getElementById("email");
let password = document.getElementById("password");

let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let success = document.getElementById("success");

let form = document.getElementById("signupForm");

function validateEmail() {
    let value = email.value;

    if (value.length > 3 && value.includes("@") && value.includes(".")) {
        emailError.innerText = "";
        return true;
    } else {
        emailError.innerText = "Make sure email is more than 3 characters and has @ and a .";
        return false;
    }
}

function validatePassword() {
    let value = password.value;

    if (value.length > 8) {
        passwordError.innerText = "";
        return true;
    } else {
        passwordError.innerText = "Make sure password is more than 8 characters.";
        return false;
    }
}

function checkValidation() {
    if (validateEmail() && validatePassword()) {
        success.innerText = "All good to go";
    } else {
        success.innerText = "";
    }
}

email.addEventListener("input", function() {
    validateEmail();
    checkValidation();
});

password.addEventListener("input", function() {
    validatePassword();
    checkValidation();
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    checkValidation();

    if (validateEmail() && validatePassword()) {
        let result = confirm("Are you sure you want to submit?");

        if (result) {
            alert("Successful signup!");
        } else {
            window.location.reload();
        }
    }
});
