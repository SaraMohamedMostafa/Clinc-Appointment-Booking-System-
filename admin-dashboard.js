
// Check Admin Login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "Admin") {
    window.location.href = "index.html";
}

// Get data from localStorage
let appointments =
    JSON.parse(localStorage.getItem("clinicAppointments")) || [];

let doctors =
    JSON.parse(localStorage.getItem("clinicDoctors")) || [];

// Get HTML elements
const appointmentsList = document.getElementById("appointmentsList");
const doctorsList = document.getElementById("doctorsList");
const addDoctorForm = document.getElementById("addDoctorForm");
const doctorMessage = document.getElementById("doctorMessage");

// Save appointments
function saveAppointments() {
    localStorage.setItem(
        "clinicAppointments",
        JSON.stringify(appointments)
    );
}

// Save doctors
function saveDoctors() {
    localStorage.setItem(
        "clinicDoctors",
        JSON.stringify(doctors)
    );
}

// Display all appointments
function displayAppointments() {

    appointmentsList.innerHTML = "";

    if (appointments.length === 0) {
        appointmentsList.textContent = "No appointments found.";
        return;
    }

    appointments.forEach(function(app) {

        const card = document.createElement("div");
        card.className = "admin-card";

        const details = document.createElement("div");

        const patient = document.createElement("h3");
        patient.textContent = "Patient: " + app.patientName;

        const doctor = document.createElement("p");
        doctor.textContent = "Doctor: " + app.doctorName;

        const date = document.createElement("p");
        date.textContent = "Date: " + app.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + app.time;

        const status = document.createElement("p");
        status.textContent = "Status: " + app.status;

        details.append(patient, doctor, date, time, status);
        card.appendChild(details);

        // Change appointment status
        const statusSelect = document.createElement("select");

        ["Booked", "Completed", "Cancelled"].forEach(function(value) {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;

            if (app.status === value) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Status";

        updateButton.addEventListener("click", function() {
            app.status = statusSelect.value;

            saveAppointments();
            displayAppointments();
        });

        card.append(statusSelect, updateButton);
        appointmentsList.appendChild(card);
    });
}

// Display all doctors
function displayDoctors() {

    doctorsList.innerHTML = "";

    if (doctors.length === 0) {
        doctorsList.textContent = "No doctors found.";
        return;
    }

    doctors.forEach(function(doctor) {

        const card = document.createElement("div");
        card.className = "admin-card";

        const name = document.createElement("h3");
        name.textContent = doctor.name;

        const specialty = document.createElement("p");
        specialty.textContent = "Specialty: " + doctor.specialty;

        const email = document.createElement("p");
        email.textContent = "Email: " + doctor.email;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + doctor.phone;

        const experience = document.createElement("p");
        experience.textContent = "Experience: " + doctor.experience;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Doctor";
        deleteButton.className = "delete-doctor-btn";

        deleteButton.addEventListener("click", function() {
            deleteDoctor(doctor.id);
        });

        card.append(
            name,
            specialty,
            email,
            phone,
            experience,
            deleteButton
        );

        doctorsList.appendChild(card);
    });
}

// Add a new doctor
addDoctorForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("doctorNameInput").value.trim();
    const email = document.getElementById("doctorEmailInput").value.trim().toLowerCase();
    const phone = document.getElementById("doctorPhoneInput").value.trim();
    const specialty = document.getElementById("doctorSpecialtyInput").value.trim();
    const experience = document.getElementById("doctorExperienceInput").value.trim();

    // Check if email already exists
    const emailExists = doctors.some(function(doctor) {
        return doctor.email.toLowerCase() === email;
    });

    if (emailExists) {
        doctorMessage.textContent = "This doctor email already exists.";
        return;
    }

    // Create new doctor
    const newDoctor = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        specialty: specialty,
        experience: experience,
        color: "#DCECF8"
    };

    doctors.push(newDoctor);

    saveDoctors();
    displayDoctors();

    addDoctorForm.reset();

    doctorMessage.textContent = "Doctor added successfully!";
});

// Delete a doctor
function deleteDoctor(doctorId) {

    const confirmed = confirm(
        "Are you sure you want to delete this doctor?"
    );

    if (!confirmed) {
        return;
    }

    doctors = doctors.filter(function(doctor) {
        return doctor.id !== doctorId;
    });

    saveDoctors();
    displayDoctors();
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Load data
displayAppointments();
displayDoctors();
