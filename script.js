
/* =====================================
   THIRUNNELLI TRAVELS
   WEBSITE FUNCTIONALITY
===================================== */


/* WHATSAPP NUMBER */

const whatsappNumber = "919446788494";


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* CLOSE MOBILE MENU AFTER CLICKING A LINK */

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* DATE SETTINGS */

const today = new Date();

const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");


/* ENQUIRY DATE */

const enquiryDate = document.getElementById("enquiry-date");

enquiryDate.min = localDate;


/* BOOKING DATE ELEMENTS */

const startDate = document.getElementById("booking-start");
const returnDate = document.getElementById("booking-return");
const numberOfDays = document.getElementById("booking-days");


/* SET MINIMUM BOOKING DATE */

startDate.min = localDate;
returnDate.min = localDate;


/* CALCULATE JOURNEY DAYS */

function calculateDays() {

    const start = startDate.value;
    const end = returnDate.value;

    if (!start) {
        numberOfDays.value = "";
        returnDate.min = localDate;
        return;
    }

    returnDate.min = start;

    if (!end) {
        numberOfDays.value = "";
        return;
    }

    const startParts = start.split("-").map(Number);
    const endParts = end.split("-").map(Number);

    const startTime = Date.UTC(
        startParts[0],
        startParts[1] - 1,
        startParts[2]
    );

    const endTime = Date.UTC(
        endParts[0],
        endParts[1] - 1,
        endParts[2]
    );

    const difference = Math.round(
        (endTime - startTime) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
        numberOfDays.value = "";
        return;
    }

    // Same-day trip = 1 day
    numberOfDays.value = difference + 1;

}


/* UPDATE DAYS WHEN DATES CHANGE */

startDate.addEventListener("change", function() {

    if (returnDate.value && returnDate.value < startDate.value) {
        returnDate.value = "";
    }

    calculateDays();

});

returnDate.addEventListener("change", calculateDays);


/* WHATSAPP MESSAGE FUNCTION */

function sendWhatsApp(message) {

    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}


/* PHONE NUMBER VALIDATION */

function validPhone(phone) {

    return /^[0-9]{10}$/.test(phone);

}


/* ENQUIRY FORM */

const enquiryForm = document.getElementById("enquiry-form");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("enquiry-name").value.trim();

    const phone = document.getElementById("enquiry-phone").value.trim();

    const pickup = document.getElementById("enquiry-pickup").value.trim();

    const destination = document.getElementById("enquiry-destination").value.trim();

    const date = enquiryDate.value || "Not specified";

    const message = document.getElementById("enquiry-message").value.trim();


    if (!validPhone(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }


    const whatsappMessage =
`THIRUNNELLI TRAVELS
NEW ENQUIRY

Customer Name: ${name}

Phone Number: ${phone}

Pickup Location: ${pickup || "Not specified"}

Destination: ${destination || "Not specified"}

Preferred Travel Date: ${date}

Message: ${message}

Please contact me regarding this enquiry.`;


    sendWhatsApp(whatsappMessage);

});


/* BOOKING FORM */

const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name = document.getElementById("booking-name").value.trim();

    const phone = document.getElementById("booking-phone").value.trim();

    const pickup = document.getElementById("booking-pickup").value.trim();

    const destination = document.getElementById("booking-destination").value.trim();

    const start = startDate.value;

    const end = returnDate.value;

    const days = numberOfDays.value;

    const passengers = document.getElementById("booking-passengers").value;

    const additional = document.getElementById("booking-message").value.trim();


    /* VALIDATE PHONE */

    if (!validPhone(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }


    /* VALIDATE DATES */

    if (!start || !end) {
        alert("Please select both journey dates.");
        return;
    }

    if (start < localDate) {
        alert("Journey date cannot be in the past.");
        return;
    }

    if (end < start) {
        alert("Return date cannot be before the journey start date.");
        return;
    }


    /* VALIDATE PASSENGERS */

    if (!passengers || Number(passengers) > 10) {
        alert("The Tata Winger can accommodate a maximum of 10 passengers.");
        return;
    }


    /* BOOKING MESSAGE */

    const whatsappMessage =
`THIRUNNELLI TRAVELS
NEW BOOKING REQUEST

CUSTOMER DETAILS

Name: ${name}

Mobile Number: ${phone}


JOURNEY DETAILS

Vehicle: Tata Winger (10 Seater)

Pickup Location: ${pickup}

Destination: ${destination}

Journey Start Date: ${start}

Return Date: ${end}

Number of Days: ${days}

Number of Passengers: ${passengers}


ADDITIONAL REQUIREMENTS

${additional || "None"}


Please check vehicle availability and contact me to confirm this booking request.

NOTE: This is a booking request, not a confirmed reservation.

No online payment has been made.`;


    sendWhatsApp(whatsappMessage);

});


/* END OF SCRIPT */
