
// Get the logged-in patient
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Check patient login
if (!currentUser || currentUser.role !== "Patient") {
    window.location.href = "index.html";
}

// Get doctor ID from URL
const params = new URLSearchParams(window.location.search);
const doctorId = Number(params.get("id"));

// Get doctors from localStorage
let doctors = JSON.parse(localStorage.getItem("clinicDoctors")) || [];

// Find selected doctor
let doctor = doctors.find(d => d.id === doctorId);

// Page elements
const doctorDetails = document.getElementById("doctorDetails");
const appointmentDate = document.getElementById("appointmentDate");
const timeSlots = document.getElementById("timeSlots");
const bookButton = document.getElementById("bookButton");
const bookingMessage = document.getElementById("bookingMessage");

let selectedTime = "";

// Available appointment times
const availableTimes = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM"
];

// Display doctor information
if (doctor) {
    doctorDetails.innerHTML = `
        <h2>${doctor.name}</h2>
        <p><strong>Specialty:</strong> ${doctor.specialty}</p>
        <p><strong>Email:</strong> ${doctor.email}</p>
        <p><strong>Phone:</strong> ${doctor.phone}</p>
        <p><strong>Experience:</strong> ${doctor.experience}</p>
    `;
} else {
    doctorDetails.innerHTML = "<p>Doctor not found.</p>";
}

// Set minimum date to today
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localToday;

// When patient chooses a date
appointmentDate.addEventListener("change", function () {
    selectedTime = "";
    bookButton.disabled = true;
    bookingMessage.textContent = "";

    displayAvailableTimes();
});

// Display available time slots
function displayAvailableTimes() {

    const selectedDate = appointmentDate.value;

    if (!selectedDate) {
        timeSlots.innerHTML = "<p>Please choose a date first.</p>";
        return;
    }

    let appointments =
        JSON.parse(localStorage.getItem("clinicAppointments")) || [];

    // Get booked times for this doctor and date
    let bookedTimes = appointments
        .filter(app =>
            app.doctorId === doctorId &&
            app.date === selectedDate &&
            app.status === "Booked"
        )
        .map(app => app.time);

    timeSlots.innerHTML = "";

    availableTimes.forEach(time => {

        const button = document.createElement("button");
        button.textContent = time;
        button.className = "time-slot";

        if (bookedTimes.includes(time)) {
            button.disabled = true;
            button.textContent = time + " - Booked";
        } else {
            button.addEventListener("click", function () {

                selectedTime = time;

                document.querySelectorAll(".time-slot").forEach(slot => {
                    slot.classList.remove("selected");
                });

                button.classList.add("selected");
                bookButton.disabled = false;
            });
        }

        timeSlots.appendChild(button);
    });
}

// Confirm appointment booking
function bookAppointment() {

    if (!doctor || !appointmentDate.value || !selectedTime) {
        bookingMessage.textContent = "Please choose a date and time.";
        return;
    }

    let appointments =
        JSON.parse(localStorage.getItem("clinicAppointments")) || [];

    // Prevent double booking
    const alreadyBooked = appointments.some(app =>
        app.doctorId === doctorId &&
        app.date === appointmentDate.value &&
        app.time === selectedTime &&
        app.status === "Booked"
    );

    if (alreadyBooked) {
        bookingMessage.textContent = "Sorry, this slot is already booked.";
        displayAvailableTimes();
        return;
    }

    const newAppointment = {
        id: Date.now(),
        patientEmail: currentUser.email,
        patientName: currentUser.name,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        date: appointmentDate.value,
        time: selectedTime,
        status: "Booked"
    };

    appointments.push(newAppointment);

    localStorage.setItem(
        "clinicAppointments",
        JSON.stringify(appointments)
    );

    bookingMessage.textContent = "Appointment booked successfully!";

    selectedTime = "";
    bookButton.disabled = true;

    displayAvailableTimes();
}

// Return to doctors page
function goToDoctors() {
    window.location.href = "doctors.html";
}
