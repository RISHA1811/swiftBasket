// filepath: login-app/frontend/public/js/login.js
document.addEventListener("DOMContentLoaded", function() {
    const submitButton = document.getElementById("submitbtn");
    const phoneInput = document.getElementById("phone");
    const captchaButton = document.getElementById("button");
    const captchaInput = document.getElementById("input");
    const captchaDisplay = document.getElementById("surat");
    
    let randomnumber = Math.floor(Math.random() * 100);
    captchaButton.textContent = randomnumber;

    submitButton.addEventListener("click", function(event) {
        event.preventDefault();
        const phone = phoneInput.value.trim().replace(/\D/g, '');
        
        if (phone.length === 10) {
            alert("Valid phone number");
            // Here you can add the logic to submit the form to the backend
        } else {
            alert("Phone number must be exactly 10 digits");
        }
    });

    captchaDisplay.addEventListener("click", function() {
        const captchaValue = captchaInput.value.trim();
        
        if (randomnumber == captchaValue) {
            alert("Captcha matched");
        } else {
            alert("Sorry, captcha does not match");
        }
    });
});