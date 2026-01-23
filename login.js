console.log("Document Object Model");

console.log (document);



const users = [
    {username: "toluwanimi09", password: "tolu_2365"},
    {username: "toluwanimi02", password: "tolu_0365"},
    {username: "Kenny01" , password: "kenny_qwerty"},
]
const errorDisplay = document.querySelector(".error");

const successDisplay = document.querySelector(".success");

const usernameInput = document.getElementById("username-input");

const passwordInput = document.getElementById("password-input");

const logInbutton = document.getElementById("log-in-button");

console.log(errorDisplay);
console.log(successDisplay); 
console.log(usernameInput);
console.log(passwordInput);
console.log(logInbutton);

logInbutton.addEventListener("click" , function () {

    const usernameInputValue = usernameInput.value
    const passwordInputValue = passwordInput.value
    
    if(usernameInputValue === "") {
        console.error("The username or password is empty ");

        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The username or password is empty";

        setTimeout(function() {
            errorDisplay.style.display = "none";
        }, 3000)

        return;
    }

    if(passwordInputValue === "" ) {
        console.error("The username or password is empty ");

        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The username or password is empty";

        setTimeout(function() {
            errorDisplay.style.display = "none";

        }, 3000)

        return;
    }

    successDisplay.style.display = "block";

    successDisplay.textContent = "Login Succesful";

    setTimeout(function() {
        successDisplay.style.display = "none";

    }, 3000)

    const form = document.querySelector('form');
    form.reset()
})
