
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


/* =====================================
   WHATSAPP BOOKING FORM
===================================== */
/* Prevent booking dates in the past */

const appointmentDateInput =
    document.getElementById("appointmentDate");

if (appointmentDateInput) {
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    appointmentDateInput.min = localToday;
}
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value.trim();

        const service =
            document.getElementById("service").value;

        const appointmentDate =
            document.getElementById("appointmentDate").value;

        const appointmentTime =
            document.getElementById("appointmentTime").value;

        const customerMessage =
            document.getElementById("customerMessage").value.trim();

        const message = `
Hello The George Hair & Nail Bar.

I would like to request an appointment.

Name: ${customerName}
Service: ${service}
Preferred Date: ${appointmentDate}
Preferred Time: ${appointmentTime}

Additional Information:
${customerMessage || "None"}

Please confirm your availability.

Thank you.
        `;

        const whatsappNumber = "27715743749";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

}
