// =====================================
// SUPABASE DATABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://fmlpjthfxdjedodlolmz.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_S06OeXytG1DsvZvHI7Rgtg_7kJ3Y0tS";
const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// =====================================
// KMG COLLEGE EVENT MANAGEMENT SYSTEM
// =====================================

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
    // LOAD AND SAVE REGISTRATIONS
    // =====================================

    function getRegistrations() {
        try {
            const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Unable to load registrations:", error);
            return [];
        }
    }

    let registrations = getRegistrations();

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

        const counts = {
            studentCount: registrations.length,
            adminTotal: registrations.length,

            webCraftCount: registrations.filter(
                item => item.event === "Web Craft"
            ).length,

            quizCount: registrations.filter(
                item => item.event === "Tech Quiz"
            ).length,

            culturalCount: registrations.filter(
                item => item.event === "Cultural Fest"
            ).length
        };

        Object.entries(counts).forEach(function ([id, value]) {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = value;
            }
        });
    }

    // =====================================
    // PAGE NAVIGATION - HOME BUTTONS
    // =====================================

    window.scrollToEvents = function () {

        const section = document.getElementById("events");

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            console.error("Events section not found!");
        }
    };

    window.scrollToRegister = function () {

        const section = document.getElementById("register");

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            console.error("Registration section not found!");
        }
    };

    // =====================================
    // SELECT EVENT
    // =====================================

    window.selectEvent = function (eventName) {

        const eventSelect = document.getElementById("event");

        if (eventSelect && validEvents.includes(eventName)) {
            eventSelect.value = eventName;
        }

        window.scrollToRegister();
    };


    // =====================================
    // KMG WELCOME POPUP - BUTTON FIX
    // =====================================

    const welcomePopup = document.getElementById("welcomePopup");


    // SHOW POPUP
    if (welcomePopup) {
        welcomePopup.style.display = "flex";
        document.body.style.overflow = "hidden";
    }


    // HIDE POPUP
    function hideWelcomePopup() {

        if (welcomePopup) {
            welcomePopup.style.display = "none";
        }

        document.body.style.overflow = "auto";
    }


    // CLOSE BUTTON
    window.closePopup = function () {
        hideWelcomePopup();
    };


    // EXPLORE EVENTS BUTTON
    window.exploreEvents = function () {

        hideWelcomePopup();

        const eventsSection = document.getElementById("events");

        if (eventsSection) {

            eventsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } else {
            console.error("Events section with id='events' was not found.");
        }

    };

  
    // =====================================
    // CONFETTI CELEBRATION
    // =====================================

    function createConfetti(container) {

        const colors = [
            "#ff1744",
            "#ffd700",
            "#00e676",
            "#00b0ff",
            "#d500f9",
            "#ff9100",
            "#ffffff",
            "#ff4081"
        ];

        const blastPoints = [
            { x: 5, y: 45, count: 45 },
            { x: 95, y: 45, count: 45 },
            { x: 50, y: 43, count: 70 }
        ];

        blastPoints.forEach(function (origin) {

            for (let i = 0; i < origin.count; i++) {

                const piece = document.createElement("span");

                piece.className = "kmg-confetti-piece";

                piece.style.left = origin.x + "%";
                piece.style.top = origin.y + "%";

                piece.style.backgroundColor =
                    colors[Math.floor(Math.random() * colors.length)];

                const angle = Math.random() * Math.PI * 2;
                const distance = 120 + Math.random() * 400;

                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                piece.style.setProperty("--confetti-x", x + "px");
                piece.style.setProperty("--confetti-y", y + "px");

                piece.style.setProperty(
                    "--confetti-rotate",
                    (Math.random() * 1200 - 600) + "deg"
                );

                piece.style.animationDelay =
                    (Math.random() * 0.5) + "s";

                piece.style.animationDuration =
                    (2 + Math.random() * 1.5) + "s";

                container.appendChild(piece);

                setTimeout(function () {
                    piece.remove();
                }, 4000);
            }
        });
    }

    // =====================================
    // FULL-SCREEN SUCCESS POPUP
    // =====================================

    function showSuccessMessage(name, eventName) {

        const oldPopup = document.getElementById("kmgSuccessPopup");

        if (oldPopup) {
            oldPopup.remove();
        }

        const overlay = document.createElement("div");
        overlay.id = "kmgSuccessPopup";
        overlay.className = "kmg-success-overlay";

        const confettiLayer = document.createElement("div");
        confettiLayer.className = "kmg-confetti-layer";

        const modal = document.createElement("div");
        modal.className = "kmg-success-modal";

        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-labelledby", "kmgSuccessTitle");

        const closeButton = document.createElement("button");
        closeButton.className = "kmg-success-close";
        closeButton.type = "button";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Close");

        const celebration = document.createElement("div");
        celebration.className = "kmg-celebration-icon";
        celebration.textContent = "🎉";

        const smallTitle = document.createElement("div");
        smallTitle.className = "kmg-success-label";
        smallTitle.textContent = "KMG COLLEGE EVENTS";

        const heading = document.createElement("h2");
        heading.id = "kmgSuccessTitle";
        heading.textContent = "Registration Successful!";

        const congratulations = document.createElement("h3");
        congratulations.className = "kmg-congratulations";
        congratulations.textContent = "Congratulations, " + name + "!";

        const message = document.createElement("p");
        message.className = "kmg-success-message";
        message.textContent =
            "You have successfully registered for " + eventName + ".";

        const eventBadge = document.createElement("div");
        eventBadge.className = "kmg-success-event";
        eventBadge.textContent = "Event: " + eventName;

        const doneButton = document.createElement("button");
        doneButton.className = "kmg-success-done";
        doneButton.type = "button";
        doneButton.textContent = "Done ✓";

        function closeSuccessPopup() {

            overlay.classList.add("kmg-success-closing");

            setTimeout(function () {
                overlay.remove();
            }, 300);
        }

        closeButton.addEventListener("click", closeSuccessPopup);
        doneButton.addEventListener("click", closeSuccessPopup);

        overlay.addEventListener("click", function (event) {

            if (event.target === overlay) {
                closeSuccessPopup();
            }
        });

        modal.appendChild(closeButton);
        modal.appendChild(celebration);
        modal.appendChild(smallTitle);
        modal.appendChild(heading);
        modal.appendChild(congratulations);
        modal.appendChild(message);
        modal.appendChild(eventBadge);
        modal.appendChild(doneButton);

        overlay.appendChild(confettiLayer);
        overlay.appendChild(modal);

        document.body.appendChild(overlay);

        createConfetti(confettiLayer);

        doneButton.focus();
    }

    // =====================================
    // FORM MESSAGE
    // =====================================

    function showFormMessage(message, isSuccess) {

        const messageElement = document.getElementById("formMessage");

        if (!messageElement) {
            return;
        }

        messageElement.textContent = message;

        messageElement.style.color =
            isSuccess ? "#15803d" : "#dc2626";
    }
    
    // =====================================
    // REGISTRATION FORM - SUPABASE DATABASE
    // =====================================

    if (form) {

        form.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const registerNumber = document.getElementById("registerNumber").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const email = document.getElementById("email").value.trim();
            const department = document.getElementById("department").value;
            const studyYear = document.getElementById("studyYear").value;
            const selectedEvent = document.getElementById("event").value;

            // NAME VALIDATION
            if (!/^[A-Za-z .'-]{2,80}$/.test(name)) {
                showFormMessage("Please enter a valid full name.", false);
                return;
            }

            // REGISTER NUMBER VALIDATION
            if (!/^[A-Za-z0-9/-]{3,30}$/.test(registerNumber)) {
                showFormMessage("Please enter a valid register number.", false);
                return;
            }

            // PHONE VALIDATION
            if (!/^[6-9][0-9]{9}$/.test(phone)) {
                showFormMessage("Please enter a valid 10-digit mobile number.", false);
                return;
            }

            // EMAIL VALIDATION
            const emailInput = document.getElementById("email");

            if (!email || !emailInput.checkValidity()) {
                showFormMessage("Please enter a valid email address.", false);
                return;
            }

            if (!department || !studyYear) {
                showFormMessage("Please complete all required fields.", false);
                return;
            }

            if (!validEvents.includes(selectedEvent)) {
                showFormMessage("Please select a valid event.", false);
                return;
            }

            // PREVENT MULTIPLE CLICKS
            const submitButton = form.querySelector('button[type="submit"]');

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Submitting...";
            }

            showFormMessage("Saving your registration...", true);

            try {

                // SEND DATA TO SUPABASE
                const { error } = await db
                    .from("registrations")
                    .insert({
                        name: name,
                        register_number: registerNumber,
                        phone: phone,
                        email: email.toLowerCase(),
                        department: department,
                        study_year: studyYear,
                        event: selectedEvent
                    });

                // CHECK DATABASE ERROR
                if (error) {

                    console.error("Supabase error:", error);

                    if (error.code === "23505") {
                        showFormMessage(
                            "You have already registered for this event.",
                            false
                        );
                    } else {
                        showFormMessage(
                            "Registration failed. Please try again.",
                            false
                        );
                    }

                    return;
                }

                // DATABASE SAVE SUCCESSFUL
                registrations.push({
                    id: Date.now(),
                    name: name,
                    registerNumber: registerNumber,
                    phone: phone,
                    email: email,
                    department: department,
                    studyYear: studyYear,
                    event: selectedEvent,
                    date: new Date().toLocaleString("en-IN")
                });

                updateDashboard();

                showFormMessage("", true);

                form.reset();

                showSuccessMessage(name, selectedEvent);

            } catch (error) {

                console.error("Registration error:", error);

                showFormMessage(
                    "Unable to connect to the database. Please try again.",
                    false
                );

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Complete Registration →";
                }

            }

        });

    }


  

            // =====================================
            // PREVENT DUPLICATE REGISTRATION
            // =====================================

            const alreadyRegistered = registrations.some(function (item) {

                const sameEmail =
                    item.email &&
                    item.email.toLowerCase() === email.toLowerCase();

                const sameRegisterNumber =
                    item.registerNumber &&
                    item.registerNumber.toLowerCase() ===
                    registerNumber.toLowerCase();

                return (
                    (sameEmail || sameRegisterNumber) &&
                    item.event === selectedEvent
                );
            });

            if (alreadyRegistered) {

                showFormMessage(
                    "You have already registered for this event.",
                    false
                );

                return;
            }

            // =====================================
            // CREATE REGISTRATION RECORD
            // =====================================

            const newRegistration = {
                id: Date.now(),
                name: name,
                registerNumber: registerNumber,
                phone: phone,
                email: email,
                department: department,
                studyYear: studyYear,
                event: selectedEvent,
                date: new Date().toLocaleString("en-IN")
            };

            // SAVE REGISTRATION

            registrations.push(newRegistration);

            try {

                saveRegistrations();

            } catch (error) {

                registrations.pop();

                showFormMessage(
                    "Unable to save registration. Please try again.",
                    false
                );

                console.error("Save error:", error);

                return;
            }

            // UPDATE DASHBOARD

            updateDashboard();

            // RESET FORM

            showFormMessage("", true);

            form.reset();

            // SUCCESS POPUP

            showSuccessMessage(name, selectedEvent);

        });
    }

    // =====================================
    // INITIAL DASHBOARD LOAD
    // =====================================

    updateDashboard();

});

// =====================================
// END OF KMG COLLEGE EVENT MANAGEMENT
// =====================================

// =====================================
// KMG WELCOME POPUP - DIRECT BUTTON FIX
// =====================================

window.closePopup = function () {

    const popup = document.getElementById("welcomePopup");

    if (popup) {
        popup.style.display = "none";
    }

    document.body.style.overflow = "auto";
};


window.exploreEvents = function () {

    // Close welcome popup
    window.closePopup();

    // Find Events section
    const eventsSection = document.getElementById("events");

    if (eventsSection) {

        setTimeout(function () {

            eventsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 200);

    } else {

        alert("Events section not found. Please check your HTML.");

    }

};
