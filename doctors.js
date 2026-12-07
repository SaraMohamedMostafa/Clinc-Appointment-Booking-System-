const doctors = [

    {
        id: 1,
        name: "Dr. Sarah Ahmed",
        specialty: "Cardiology",
        email: "sarah@clinic.com",
        phone: "01012345678",
        experience: "8 Years",
        color: "#DCECF8"
    },

    {
        id: 2,
        name: "Dr. Ahmed Ali",
        specialty: "Dentistry",
        email: "ahmed@clinic.com",
        phone: "01023456789",
        experience: "6 Years",
        color: "#E4F2EA"
    },

    {
        id: 3,
        name: "Dr. Mona Hassan",
        specialty: "Dermatology",
        email: "mona@clinic.com",
        phone: "01034567890",
        experience: "10 Years",
        color: "#F9E8E8"
    },

    {
        id: 4,
        name: "Dr. Omar Mohamed",
        specialty: "Pediatrics",
        email: "omar@clinic.com",
        phone: "01045678901",
        experience: "5 Years",
        color: "#F5EEDC"
    },

    {
        id: 5,
        name: "Dr. Nour Ali",
        specialty: "Ophthalmology",
        email: "nour@clinic.com",
        phone: "01056789012",
        experience: "7 Years",
        color: "#EDE7F6"
    }

];


// Save Doctors Data for Other Pages
if (!localStorage.getItem("clinicDoctors")) {

    localStorage.setItem(
        "clinicDoctors",
        JSON.stringify(doctors)
    );

}


// Check Patient Login
const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser || currentUser.role !== "Patient") {

    window.location.href = "index.html";

}


// Get HTML Elements
const doctorsList = document.getElementById("doctorsList");

const searchInput = document.getElementById("searchInput");

const specialtyFilter =
    document.getElementById("specialtyFilter");

const noResults = document.getElementById("noResults");


// Display Doctors
function displayDoctors(doctorsToShow) {

    doctorsList.innerHTML = "";

    noResults.classList.add("hidden");


    if (doctorsToShow.length === 0) {

        noResults.classList.remove("hidden");

        return;
    }


    doctorsToShow.forEach(function(doctor) {

        const card = document.createElement("div");

        card.className = "doctor-card";


        // Doctor Initials
        const initials = doctor.name
            .replace("Dr. ", "")
            .split(" ")
            .map(function(word) {
                return word[0];
            })
            .join("")
            .slice(0, 2);


        const avatar = document.createElement("div");

        avatar.className = "doctor-avatar";

        avatar.textContent = initials;

        avatar.style.backgroundColor = doctor.color;


        const name = document.createElement("h3");

        name.textContent = doctor.name;


        const specialty = document.createElement("p");

        specialty.textContent =
            "Specialty: " + doctor.specialty;


        const experience = document.createElement("p");

        experience.textContent =
            "Experience: " + doctor.experience;


        const button = document.createElement("button");

        button.className = "details-btn";

        button.textContent = "View Details";


        // Open Doctor Details Page
        button.addEventListener("click", function() {

            window.location.href =
                "doctor-details.html?id=" + doctor.id;

        });


        card.appendChild(avatar);

        card.appendChild(name);

        card.appendChild(specialty);

        card.appendChild(experience);

        card.appendChild(button);


        doctorsList.appendChild(card);

    });

}


// Search and Filter Doctors
function filterDoctors() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const selectedSpecialty =
        specialtyFilter.value;


    const filteredDoctors = doctors.filter(function(doctor) {

        const matchesName =
            doctor.name.toLowerCase().includes(searchValue);

        const matchesSpecialty =
            selectedSpecialty === "All" ||
            doctor.specialty === selectedSpecialty;


        return matchesName && matchesSpecialty;

    });


    displayDoctors(filteredDoctors);

}


// Search Events
searchInput.addEventListener("input", filterDoctors);

specialtyFilter.addEventListener("change", filterDoctors);


// Back to Dashboard
document.getElementById("backBtn")
.addEventListener("click", function() {

    window.location.href = "patient-dashboard.html";

});


// Display All Doctors Initially
displayDoctors(doctors);
