const reserveBtn = document.getElementById("reserveBtn");

const bookingSection = document.getElementById("bookingSection");

const availableSlots = document.getElementById("availableSlots");

const bookingId = document.getElementById("bookingId");

const timer = document.getElementById("timer");

const status = document.getElementById("status");


reserveBtn.addEventListener("click", function () {

    // Reduce available slots
    let slots = Number(availableSlots.textContent);

    if (slots > 0) {

        slots = slots - 1;

        availableSlots.textContent = slots;


        // Show booking section
        bookingSection.style.display = "block";


        // Generate booking ID
        bookingId.textContent =
            "MP" + Math.floor(1000 + Math.random() * 9000);
            // Generate QR code
const qrData =
    "MetroPark | Parking B | Slot B-18 | Booking ID: "
    + bookingId.textContent;

new QRCode(document.getElementById("qrcode"), {
    text: qrData,
    width: 128,
    height: 128
});


        // Disable reserve button
        reserveBtn.disabled = true;

        reserveBtn.textContent = "Slot Reserved";


        // Start timer
        startTimer();

    }

});
function startTimer() {

    let timeLeft = 10;

    function updateTimer() {

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        seconds = seconds < 10 ? "0" + seconds : seconds;

        timer.textContent = minutes + ":" + seconds;

        if (timeLeft <= 0) {

            clearInterval(countdown);

            timer.textContent = "00:00";

            status.textContent = "Reservation expired ❌";
            availableSlots.textContent =
    Number(availableSlots.textContent) + 1;
            status.style.color = "red";
            reserveBtn.disabled = false;
reserveBtn.textContent = "Reserve Slot";

            return;
        }

        timeLeft--;
    }

    updateTimer();

    const countdown = setInterval(updateTimer, 1000);
}