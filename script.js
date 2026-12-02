
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // KMG COLLEGE EVENT MANAGEMENT SYSTEM
    // =====================================

    const STORAGE_KEY = "kmgRegistrations";

    const validEvents = [
        "Web Craft",
        "Tech Quiz",
        "Cultural Fest"
    ];

    const form = document.getElementById("registrationForm");

    // =====================================
    // LOAD REGISTRATION DATA
    // =====================================

    function getRegistrations() {

        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];
        } catch (error) {
            console.error("Unable to load registrations", error);
            return [];
        }

    }

    let registrations = getRegistrations();

    // =====================================
    // SAVE REGISTRATION DATA
    // =====================================

    function saveRegistrations() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(registrations)
        );

    }

    // =====================================
    // UPDATE ADMIN DASHBOARD
    // =====================================

    function updateDashboard() {

        const total = registrations.length;

        const webCraft = registrations.filter(
            item => item.event === "Web Craft"
        ).length;

        const quiz = registrations.filter(
            item => item.event === "Tech Quiz"
        ).length;

        const cultural = registrations.filter(
            item => item.event === "Cultural Fest"
        ).length;

        document.getElementById("studentCount").textContent = total;

        document.getElementById("adminTotal").textContent = total;

        document.getElementById("webCraftCount").textContent = webCraft;

        document.getElementById("quizCount").textContent = quiz;

        document.getElementById("culturalCount").textContent = cultural;

    }

    // =====================================
    // SCROLL TO EVENTS
    // =====================================

    window.scrollToEvents = function () {

        document.getElementById("events").scrollIntoView({
            behavior: "smooth"
        });

    };

    // =====================================
    // SCROLL TO REGISTRATION
    // =====================================

    window.scrollToRegister = function () {

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });

    };

    // =====================================
    // SELECT EVENT
    // =====================================

    window.selectEvent = function (eventName) {

        const eventSelect = document.getElementById("event");

        if (validEvents.includes(eventName)) {

            eventSelect.value = eventName;

        }

        window.scrollToRegister();

    };

    // =====================================
    // CLOSE WELCOME POPUP
    // =====================================

    window.closePopup = function () {

        const popup = document.getElementById("welcomePopup");

        if (popup) {
            popup.style.display = "none";
        }

    };

    // =====================================
    // SUCCESS NOTIFICATION
    // =====================================

    function showSuccessMessage(name, eventName) {

        const message = document.createElement("div");

        message.className = "success-popup";

        const icon = document.createElement("div");
        icon.className = "success-icon";
        icon.textContent = "✓";

        const content = document.createElement("div");

        const heading = document.createElement("strong");
        heading.textContent = "Registration Successful!";

        const paragraph = document.createElement("p");
        paragraph.textContent =
            name + ", you are registered for " + eventName + ".";

        const closeButton = document.createElement("button");
        closeButton.textContent = "×";
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", "Close notification");

        closeButton.addEventListener("click", function () {
            message.remove();
        });

        content.appendChild(heading);
        content.appendChild(paragraph);

        message.appendChild(icon);
        message.appendChild(content);
        message.appendChild(closeButton);

        document.body.appendChild(message);

        setTimeout(function () {

            if (message.parentElement) {
                message.remove();
            }

        }, 5000);

    }

    // =====================================
    // REGISTRATION FORM
    // =====================================

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            // GET STUDENT DETAILS

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const department =
                document.getElementById("department").value;

            const selectedEvent =
                document.getElementById("event").value;

            // VALIDATION

            if (!name) {
                alert("Please enter your full name.");
                return;
            }

            if (!email) {
                alert("Please enter your email address.");
                return;
            }

            const emailInput = document.getElementById("email");

            if (!emailInput.checkValidity()) {
                alert("Please enter a valid email address.");
                return;
            }

            if (!department) {
                alert("Please select your department.");
                return;
            }

            if (!validEvents.includes(selectedEvent)) {
                alert("Please select a valid event.");
                return;
            }

            // PREVENT DUPLICATE REGISTRATION
            // Same email cannot register twice for one event.

            const alreadyRegistered = registrations.some(function (item) {

                return (
                    item.email.toLowerCase() === email.toLowerCase() &&
                    item.event === selectedEvent
                );

            });

            if (alreadyRegistered) {

                alert("You have already registered for this event.");

                return;

            }

            // CREATE REGISTRATION RECORD

            const newRegistration = {

                id: Date.now(),

                name: name,

                email: email,

                department: department,

                event: selectedEvent,

                date: new Date().toLocaleString("en-IN")

            };

            // SAVE REGISTRATION

            registrations.push(newRegistration);

            try {

                saveRegistrations();

            } catch (error) {

                registrations.pop();

                alert("Unable to save registration. Please try again.");

                return;

            }

            // UPDATE DASHBOARD

            updateDashboard();

            // SHOW SUCCESS MESSAGE

            showSuccessMessage(name, selectedEvent);

            // CLEAR FORM

            form.reset();

        });

    }

    // =====================================
    // INITIAL DASHBOARD LOAD
    // =====================================

    updateDashboard();

});
