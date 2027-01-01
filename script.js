// PEEKAY TRAVELS - WhatsApp Booking

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get customer details

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let pickup = document.getElementById("pickup").value;
    let destination = document.getElementById("destination").value;
    let date = document.getElementById("travelDate").value;
    let trip = document.getElementById("tripType").value;

    // WhatsApp number

    let whatsappNumber = "918778832432";

    // Create booking message

    let message =
        "NEW BOOKING ENQUIRY - PEEKAY TRAVELS\n\n" +
        "Customer Name: " + name + "\n" +
        "Mobile Number: " + phone + "\n" +
        "Pickup Location: " + pickup + "\n" +
        "Destination: " + destination + "\n" +
        "Travel Date: " + date + "\n" +
        "Trip Type: " + trip;

    // Open WhatsApp

    let url = "https://wa.me/" + whatsappNumber +
              "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

});