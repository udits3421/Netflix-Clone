emailjs.init("3If9Ww0hgnQta_daX");

const signinBox = document.getElementById("signin-box");
const signupBox = document.getElementById("signup-box");
const otpBox = document.getElementById("otp-box");
const passwordBox = document.getElementById("password-box");

const signinMsg = document.getElementById("signin-msg");
const signupMsg = document.getElementById("signup-msg");
const otpMsg = document.getElementById("otp-msg");
const passwordMsg = document.getElementById("password-msg");

const signupBtn = document.getElementById("signup-btn");
const otpInput = document.getElementById("otp");

let saved = JSON.parse(localStorage.getItem("users") || "{}");
const users = Array.isArray(saved) ? {} : saved;

let generatedOtp = null;
let pendingEmail = "";

function showBox(box) {
    signinBox.hidden = true;
    signupBox.hidden = true;
    otpBox.hidden = true;
    passwordBox.hidden = true;
    box.hidden = false;
}

document.getElementById("show-signup").addEventListener("click", function (e) {
    e.preventDefault();
    signinMsg.textContent = "";
    showBox(signupBox);
});

document.getElementById("show-signin").addEventListener("click", function (e) {
    e.preventDefault();
    signupMsg.textContent = "";
    showBox(signinBox);
});

signinBox.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const pass = document.getElementById("password").value;

    if (!users[email]) {
        signinMsg.textContent = "Account not found. Please create an account.";
    } else if (users[email] !== pass) {
        signinMsg.textContent = "Incorrect password. Try again.";
    } else {
        window.location.href = "signedIn.html";
    }
});

signupBox.addEventListener("submit", function (e) {
    e.preventDefault();
    signupMsg.textContent = "";
    const email = document.getElementById("signup-email").value.trim().toLowerCase();

    if (users[email]) {
        signupMsg.textContent = "Account already exists. Please sign in.";
        return;
    }

    generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    signupBtn.disabled = true;
    signupBtn.textContent = "Sending OTP...";

    emailjs.send("service_58guj7x", "template_qao68tk", {
        to_email: email,
        otp_code: generatedOtp
    }).then(function () {
        pendingEmail = email;
        document.getElementById("user-email").textContent = email;
        otpMsg.textContent = "Check your inbox or spam for the 6-digit code.";
        showBox(otpBox);
    }).catch(function () {
        signupMsg.textContent = "Could not send OTP. Please try again.";
    }).finally(function () {
        signupBtn.disabled = false;
        signupBtn.textContent = "Send OTP";
    });
});

otpBox.addEventListener("submit", function (e) {
    e.preventDefault();
    if (otpInput.value.trim() === generatedOtp) {
        generatedOtp = null;
        otpInput.value = "";
        otpMsg.textContent = "";
        document.getElementById("verified-email").textContent = pendingEmail;
        showBox(passwordBox);
    } else {
        otpMsg.textContent = "Invalid OTP. Please check your email and try again.";
    }
});

document.getElementById("back-btn").addEventListener("click", function () {
    generatedOtp = null;
    otpInput.value = "";
    otpMsg.textContent = "";
    showBox(signupBox);
});

passwordBox.addEventListener("submit", function (e) {
    e.preventDefault();
    const newPass = document.getElementById("new-password").value;
    const confirmPass = document.getElementById("confirm-password").value;

    if (newPass !== confirmPass) {
        passwordMsg.textContent = "Passwords do not match.";
    } else {
        users[pendingEmail] = newPass;
        localStorage.setItem("users", JSON.stringify(users));
        window.location.href = "signedIn.html";
    }
});