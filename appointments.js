
// Get logged-in patient
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Check patient login
if (!currentUser || currentUser.role !== "Patient") {
    window.location.href = "index.html";
}

// Get appointments from localStorage
let appointments =
    JSON.parse(localStorage.getItem("clinicAppointments")) || [];

// Available time slots
const availableTimes = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM"
];

// Get today's date in local format
function getToday() {
    const today = new Date();

    return new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
}

// Save appointments
function saveAppointments() {
    localStorage.setItem(
        "clinicAppointments",
        JSON.stringify(appointments)
    );
}

// Get appointments for current patient
function getMyAppointments() {
    return appointments.filter(app =>
        app.patientEmail === currentUser.email
    );
}

// Display all appointments
function displayAppointments() {

    const upcomingContainer =
        document.getElementById("upcomingAppointments");

    const historyContainer =
        document.getElementById("appointmentHistory");

    upcomingContainer.innerHTML = "";
    historyContainer.innerHTML = "";

    const myAppointments = getMyAppointments();

    const upcoming = myAppointments.filter(app =>
        app.status === "Booked" && app.date >= getToday()
    );

    const history = myAppointments.filter(app =>
        app.status === "Completed" ||
        app.status === "Cancelled" ||
        app.date < getToday()
    );

    if (upcoming.length === 0) {
        upcomingContainer.innerHTML =
            "<p>You have no upcoming appointments.</p>";
    } else {
        upcoming.forEach(app => {
            upcomingContainer.appendChild(
                createAppointmentCard(app, true)
            );
        });
    }

    if (history.length === 0) {
        historyContainer.innerHTML =
            "<p>No appointment history yet.</p>";
    } else {
        history.forEach(app => {
            historyContainer.appendChild(
                createAppointmentCard(app, false)
            );
        });
    }
}

// Create appointment card
function createAppointmentCard(app, isUpcoming) {

    const card = document.createElement("div");
    card.className = "appointment-card";

    const doctorName = document.createElement("h3");
    doctorName.textContent = app.doctorName;

    const specialty = document.createElement("p");
    specialty.textContent = "Specialty: " + app.specialty;

    const date = document.createElement("p");
    date.textContent = "Date: " + app.date;

    const time = document.createElement("p");
    time.textContent = "Time: " + app.time;

    const status = document.createElement("p");
    status.textContent = "Status: " + app.status;

    card.append(
        doctorName,
        specialty,
        date,
        time,
        status
    );

    if (isUpcoming) {

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel Appointment";
        cancelButton.className = "cancel-btn";

        cancelButton.addEventListener("click", function () {
            cancelAppointment(app.id);
        });

        const rescheduleButton = document.createElement("button");
        rescheduleButton.textContent = "Reschedule";
        rescheduleButton.className = "reschedule-btn";

        rescheduleButton.addEventListener("click", function () {
            showRescheduleOptions(app, card);
        });

        card.append(cancelButton, rescheduleButton);
    }

    return card;
}

// Cancel appointment
function cancelAppointment(appointmentId) {

    const confirmed = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) {
        return;
    }

    const appointment = appointments.find(app =>
        app.id === appointmentId &&
        app.patientEmail === currentUser.email
    );

    if (appointment) {
        appointment.status = "Cancelled";
        saveAppointments();
        displayAppointments();
    }
}

// Show reschedule controls
function showRescheduleOptions(app, card) {

    if (card.querySelector(".reschedule-controls")) {
        return;
    }

    const controls = document.createElement("div");
    controls.className = "reschedule-controls";

    const dateInput = document.createElement("input");
    dateInput.type = "date";
    dateInput.min = getToday();
    dateInput.value = app.date;

    const timeSelect = document.createElement("select");

    availableTimes.forEach(time => {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = time;
        timeSelect.appendChild(option);
    });

    timeSelect.value = app.time;

    const saveButton = document.createElement("button");
    saveButton.textContent = "Save New Appointment";
    saveButton.className = "save-btn";

    const message = document.createElement("p");

    saveButton.addEventListener("click", function () {

        if (!dateInput.value) {
            message.textContent = "Please choose a date.";
            return;
        }

        if (dateInput.value < getToday()) {
            message.textContent = "Please choose a future date.";
            return;
        }

        const newDate = dateInput.value;
        const newTime = timeSelect.value;

        // Check if the new slot is already booked
        const slotTaken = appointments.some(other =>
            other.id !== app.id &&
            other.doctorId === app.doctorId &&
            other.date === newDate &&
            other.time === newTime &&
            other.status === "Booked"
        );

        if (slotTaken) {
            message.textContent = "This time slot is already booked.";
            return;
        }

        app.date = newDate;
        app.time = newTime;

        saveAppointments();
        displayAppointments();
    });

    controls.append(
        dateInput,
        timeSelect,
        saveButton,
        message
    );

    card.appendChild(controls);
}

// Back to patient dashboard
function goToDashboard() {
    window.location.href = "patient-dashboard.html";
}

// Load appointments when page opens
displayAppointments();
