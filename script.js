
// Get HTML Elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const message = document.getElementById("message");


// Switch Between Login and Register
function showLogin() {

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    hideMessage();
}


function showRegister() {

    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    hideMessage();
}


// Connect Navigation Buttons
loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

document.getElementById("goRegister").addEventListener("click", function(event) {
    event.preventDefault();
    showRegister();
});

document.getElementById("goLogin").addEventListener("click", function(event) {
    event.preventDefault();
    showLogin();
});


// Display Messages
function showMessage(text, type) {

    message.textContent = text;

    message.className = "message " + type;
}


function hideMessage() {

    message.textContent = "";
    message.className = "message hidden";
}


// Get Registered Users
function getUsers() {

    return JSON.parse(localStorage.getItem("clinicUsers")) || [];
}


// Register New Patient
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const users = getUsers();


    // Check Password Length
    if (password.length < 6) {

        showMessage("Password must be at least 6 characters.", "error");

        return;
    }


    // Check Password Match
    if (password !== confirmPassword) {

        showMessage("Passwords do not match!", "error");

        return;
    }


    // Check Existing Email
    const existingUser = users.find(function(user) {

        return user.email === email;

    });


    if (existingUser) {

        showMessage("This email is already registered.", "error");

        return;
    }


    // Create New User
    const newUser = {

        name: name,
        email: email,
        password: password,
        role: "Patient"

    };


    // Save User
    users.push(newUser);

    localStorage.setItem("clinicUsers", JSON.stringify(users));


    showMessage("Registration completed successfully!", "success");

    registerForm.reset();

});



// Login Existing User
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const role = document.getElementById("userRole").value;

    const users = getUsers();

    // Find User
    const user = users.find(function(item) {
        return item.email === email &&
               item.password === password &&
               item.role === role;
    });

    // Check Login
    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        if (role === "Patient") {
            window.location.href = "patient-dashboard.html";
        }
        else if (role === "Doctor") {
            window.location.href = "doctor-dashboard.html";
        }
        else if (role === "Admin") {
            window.location.href = "admin-dashboard.html";
        }

    }
    else {
        showMessage("Invalid email, password, or account type.", "error");
    }

});

// Show or Hide Password
document.querySelectorAll(".toggle-password").forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId = this.getAttribute("data-target");

        const passwordInput = document.getElementById(targetId);


        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            this.textContent = "Hide";

        } else {

            passwordInput.type = "password";

            this.textContent = "Show";

        }

    });

}
);
// Create Admin Account
const adminAccounts = JSON.parse(localStorage.getItem("clinicUsers")) || [];

if (!adminAccounts.some(item => item.email === "admin@clinic.com")) {
    adminAccounts.push({
        name: "Clinic Admin",
        email: "admin@clinic.com",
        password: "123456",
        role: "Admin"
    });

    localStorage.setItem("clinicUsers", JSON.stringify(adminAccounts));
}

 // Create Doctor Account
const doctorAccounts = JSON.parse(localStorage.getItem("clinicUsers")) || [];

if (!doctorAccounts.some(item => item.email === "sarah@clinic.com")) {
    doctorAccounts.push({
        name: "Dr. Sarah Ahmed",
        email: "sarah@clinic.com",
        password: "123456",
        role: "Doctor"
    });

    localStorage.setItem("clinicUsers", JSON.stringify(doctorAccounts));
}
