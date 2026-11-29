
// =====================================
// THIRUNNELLI TRAVELS
// BOOKING ENQUIRY FORM
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) {
        console.error("Booking form not found.");
        return;
    }

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get booking details

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pickup = document.getElementById("pickup").value.trim();
        const destination = document.getElementById("destination").value.trim();
        const date = document.getElementById("travelDate").value;
        const days = document.getElementById("days").value;
        const passengers = document.getElementById("passengers").value;
        const message = document.getElementById("message").value.trim();

        // Validate required fields

        if (
            !name ||
            !phone ||
            !pickup ||
            !destination ||
            !date ||
            !days ||
            !passengers
        ) {
            alert("Please fill in all the required fields.");
            return;
        }

        if (!/^[0-9+\-\s]{10,15}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        if (Number(days) < 1 || Number(passengers) < 1) {
            alert("Please enter valid numbers of days and passengers.");
            return;
        }

        // Primary WhatsApp number

        const whatsappNumber = "919446788494";

        // Create enquiry message

        const enquiry = `
Hello Thirunnelli Travels!

I would like to enquire about a trip.

Name: ${name}
Phone: ${phone}
Pickup Location: ${pickup}
Destination: ${destination}
Travel Date: ${date}
Number of Days: ${days}
Number of Passengers: ${passengers}
Additional Details: ${message || "None"}

Please contact me regarding availability and fare.

Thank you!
`;

        // Create WhatsApp URL

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(enquiry);

        // Open WhatsApp

        window.location.href = whatsappURL;

    });

});
