console.log("Document Object Model");

console.log(document);

const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const messageInput = document.getElementById("message-input");
const submitButton = document.getElementById("submit-button");
const errorDisplay = document.querySelector(".error");
const successDisplay = document.querySelector(".success");

console.log(errorDisplay);
console.log(successDisplay);
console.log(nameInput);
console.log(emailInput);
console.log(messageInput);
console.log(submitButton);

submitButton.addEventListener("click" , function () {
    const nameInputValue = nameInput.value
    const emailInputValue = emailInput.value
    const messageInputValue = messageInput.value

    if(nameInputValue === "") {
        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The name has not been entered";

        setTimeout(function() {
            errorDisplay.style.display = "none" ;
        }, 3000);

        return;
    }   

    if(emailInputValue === "") {
        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The email has not been entered";

        setTimeout(function() {
            errorDisplay.style.display = "none" ;
        }, 3000);

        return;
    } 
    if(!emailInputValue.includes('@')) {
        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The email format is invalid";

        setTimeout(function() {
            errorDisplay.style.display = "none" ;
        }, 3000);

        return;
    } 
    if(messageInputValue === "") {
        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The message has not been entered";

        setTimeout(function() {
            errorDisplay.style.display = "none" ;
        }, 3000);

        return;
    }

    if(messageInputValue.length <10) {
        errorDisplay.style.display = "block";

        errorDisplay.textContent = "The message has at least 10 characters";

        setTimeout(function() {
            errorDisplay.style.display = "none" ;
        }, 3000);

        return;
    } 

    successDisplay.style.display = "block";

    successDisplay.textContent = "Thank you , Your message has been sent";

    setTimeout(function() { 
        successDisplay.style.display = "none" ;
    }, 3000);

    const form = document.querySelector('form');
    form.reset();
    
})