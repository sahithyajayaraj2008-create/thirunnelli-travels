
/* =====================================
   THIRUNNELLI TRAVELS
   ENQUIRY AND BOOKING SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const whatsappNumber = "919446788494";


    // =====================================
    // GENERAL ENQUIRY FORM
    // =====================================

    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("enquiryName").value.trim();
            const phone = document.getElementById("enquiryPhone").value.trim();
            const message = document.getElementById("enquiryMessage").value.trim();

            if (!name || !phone || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            const whatsappMessage =
                "Hello Thirunnelli Travels!\n\n" +
                "I have a general enquiry.\n\n" +
                "Name: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Enquiry: " + message;

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }


    // =====================================
    // BOOKING DATE CALCULATION
    // =====================================

    const startDateInput = document.getElementById("startDate");
    const returnDateInput = document.getElementById("returnDate");
    const bookingDaysInput = document.getElementById("bookingDays");

    function calculateDays() {

        if (!startDateInput || !returnDateInput || !bookingDaysInput) {
            return;
        }

        const startDate = startDateInput.value;
        const returnDate = returnDateInput.value;

        bookingDaysInput.value = "";

        if (startDate && returnDate) {

            const start = new Date(startDate + "T00:00:00");
            const end = new Date(returnDate + "T00:00:00");

            const difference = end - start;
            const days = difference / (1000 * 60 * 60 * 24);

            if (days < 1) {
                alert("Return date must be after the journey start date.");
                returnDateInput.value = "";
                return;
            }

            bookingDaysInput.value = days + 1;
        }
    }

    if (startDateInput && returnDateInput) {

        startDateInput.addEventListener("change", function () {

            returnDateInput.min = startDateInput.value;
            calculateDays();

        });

        returnDateInput.addEventListener("change", calculateDays);

    }


    // =====================================
    // BOOKING FORM
    // =====================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("bookingName").value.trim();
            const phone = document.getElementById("bookingPhone").value.trim();
            const pickup = document.getElementById("bookingPickup").value.trim();
            const destination = document.getElementById("bookingDestination").value.trim();
            const startDate = document.getElementById("startDate").value;
            const returnDate = document.getElementById("returnDate").value;
            const days = document.getElementById("bookingDays").value;
            const passengers = Number(document.getElementById("bookingPassengers").value);
            const message = document.getElementById("bookingMessage").value.trim();

            if (
                !name ||
                !phone ||
                !pickup ||
                !destination ||
                !startDate ||
                !returnDate ||
                !days ||
                !passengers
            ) {
                alert("Please fill in all required booking details.");
                return;
            }

            if (passengers < 1 || passengers > 10) {
                alert("Our current Tata Winger has a maximum capacity of 10 passengers.");
                return;
            }

            if (new Date(returnDate + "T00:00:00") <= new Date(startDate + "T00:00:00")) {
                alert("Return date must be after the journey start date.");
                return;
            }

            const whatsappMessage =
                "Hello Thirunnelli Travels!\n\n" +
                "I would like to REQUEST A BOOKING.\n\n" +
                "Name: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Pickup Location: " + pickup + "\n" +
                "Destination: " + destination + "\n" +
                "Journey Start Date: " + startDate + "\n" +
                "Return Date: " + returnDate + "\n" +
                "Number of Days: " + days + "\n" +
                "Number of Passengers: " + passengers + "\n" +
                "Vehicle: Tata Winger (10 seats)\n" +
                "Additional Requirements: " + (message || "None") +
                "\n\nPlease confirm vehicle availability and booking.";

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }

});
