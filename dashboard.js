let currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);


// Check Login Status
if (!currentUser || currentUser.role !== "Patient") {

    window.location.href = "index.html";

} else {

    loadDashboard();

}


// Load Patient Information
function loadDashboard() {

    document.getElementById("welcomeName").textContent =
        "Welcome, " + currentUser.name + "!";

    document.getElementById("patientName").textContent =
        currentUser.name;

    document.getElementById("patientEmail").textContent =
        currentUser.email;

    document.getElementById("editName").value =
        currentUser.name;

    document.getElementById("editEmail").value =
        currentUser.email;

    loadAppointments();

}


// Show Edit Form
document.getElementById("editBtn").addEventListener("click", function() {

    document.getElementById("editProfileForm")
        .classList.remove("hidden");

    document.getElementById("profileInfo")
        .classList.add("hidden");

});


// Cancel Editing
document.getElementById("cancelEdit").addEventListener("click", function() {

    document.getElementById("editProfileForm")
        .classList.add("hidden");

    document.getElementById("profileInfo")
        .classList.remove("hidden");

});


// Save Profile Changes
document.getElementById("editProfileForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const newName =
        document.getElementById("editName").value.trim();

    const newEmail =
        document.getElementById("editEmail").value.trim().toLowerCase();


    let users = JSON.parse(
        localStorage.getItem("clinicUsers")
    ) || [];


    // Check if another user uses this email
    const emailExists = users.some(function(user) {

        return user.email === newEmail &&
               user.email !== currentUser.email;

    });


    if (emailExists) {

        alert("This email is already registered!");

        return;
    }


    // Update User Information
    users = users.map(function(user) {

        if (user.email === currentUser.email) {

            return {
                ...user,
                name: newName,
                email: newEmail
            };

        }

        return user;

    });


    // Save Updated Information
    currentUser.name = newName;
    currentUser.email = newEmail;

    localStorage.setItem("clinicUsers", JSON.stringify(users));

    localStorage.setItem("currentUser", JSON.stringify(currentUser));


    alert("Profile updated successfully!");

    document.getElementById("editProfileForm")
        .classList.add("hidden");

    document.getElementById("profileInfo")
        .classList.remove("hidden");

    loadDashboard();

});


// Load Appointments
function loadAppointments() {

    const appointments = JSON.parse(
        localStorage.getItem("clinicAppointments")
    ) || [];

    const today = new Date().toISOString().split("T")[0];

    const myAppointments = appointments.filter(function(item) {

        return item.patientEmail === currentUser.email;

    });


    const upcoming = myAppointments.filter(function(item) {

        return item.status === "Booked" && item.date >= today;

    });


    const previous = myAppointments.filter(function(item) {

        return item.status === "Completed" ||
               item.status === "Cancelled" ||
               (item.status === "Booked" && item.date < today);

    });


    document.getElementById("upcomingCount").textContent =
        upcoming.length;

    document.getElementById("previousCount").textContent =
        previous.length;


    const list = document.getElementById("appointmentsList");

    list.innerHTML = "";


    if (upcoming.length === 0) {

        list.innerHTML =
            '<p class="empty-message">You have no upcoming appointments.</p>';

        return;

    }


    upcoming.forEach(function(appointment) {

        const card = document.createElement("div");

        card.className = "appointment-item";

        card.innerHTML = `
            <h3>${appointment.doctorName}</h3>
            <p>Specialty: ${appointment.specialty}</p>
            <p>Date: ${appointment.date}</p>
            <p>Time: ${appointment.time}</p>
            <p>Status: ${appointment.status}</p>
        `;

        list.appendChild(card);

    });

}


// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";

});
