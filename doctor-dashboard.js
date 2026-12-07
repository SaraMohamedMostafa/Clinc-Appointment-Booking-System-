
// Get logged-in user
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Check doctor login
if (!currentUser || currentUser.role !== "Doctor") {
    window.location.href = "index.html";
}

// Get doctors and appointments
const doctors =
    JSON.parse(localStorage.getItem("clinicDoctors")) || [];

const appointments =
    JSON.parse(localStorage.getItem("clinicAppointments")) || [];

// Find doctor using login email
const doctor = doctors.find(d =>
    d.email.toLowerCase() === currentUser.email.toLowerCase()
);

// Page elements
const doctorName = document.getElementById("doctorName");
const doctorSpecialty = document.getElementById("doctorSpecialty");
const scheduleDate = document.getElementById("scheduleDate");
const scheduleList = document.getElementById("scheduleList");

// Get today's date
function getToday() {
    const today = new Date();

    return new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
}

// Set default date to today
scheduleDate.value = getToday();

// Display doctor information
if (doctor) {
    doctorName.textContent = "Welcome, " + doctor.name;
    doctorSpecialty.textContent = "Specialty: " + doctor.specialty;
} else {
    doctorName.textContent = "Doctor account not found";
    doctorSpecialty.textContent =
        "Please use an account linked to a doctor record.";
}

// Display daily schedule
function displaySchedule() {

    scheduleList.innerHTML = "";

    if (!doctor) {
        scheduleList.textContent = "Doctor information is not available.";
        return;
    }

    const selectedDate = scheduleDate.value;

    if (!selectedDate) {
        scheduleList.textContent = "Please choose a date.";
        return;
    }

    // Get this doctor's appointments on selected date
    const dailyAppointments = appointments.filter(app =>
        app.doctorId === doctor.id &&
        app.date === selectedDate &&
        app.status === "Booked"
    );

    if (dailyAppointments.length === 0) {
        scheduleList.textContent =
            "There are no appointments for this date.";
        return;
    }

    // Sort appointments by time
    dailyAppointments.sort((a, b) =>
        a.time.localeCompare(b.time)
    );

    dailyAppointments.forEach(app => {

        const card = document.createElement("div");
        card.className = "doctor-appointment-card";

        const patient = document.createElement("h3");
        patient.textContent = app.patientName;

        const date = document.createElement("p");
        date.textContent = "Date: " + app.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + app.time;

        const email = document.createElement("p");
        email.textContent = "Patient Email: " + app.patientEmail;

        const status = document.createElement("p");
        status.textContent = "Status: " + app.status;

        card.append(patient, date, time, email, status);

        scheduleList.appendChild(card);
    });
}

// Update schedule when date changes
scheduleDate.addEventListener("change", displaySchedule);

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Load schedule
displaySchedule();
