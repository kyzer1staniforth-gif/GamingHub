
// ========================================
// GamingHub JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // Mouse Finder functionality
    // ========================================

    const findMouseButton = document.getElementById("find-mouse");

    if (findMouseButton) {

        findMouseButton.addEventListener("click", function () {

            // Collect the user's choices

            const grip = document.getElementById("grip").value;
            const handSize = document.getElementById("hand-size").value;
            const weight = document.getElementById("weight").value;
            const connection = document.getElementById("connection").value;
            const budget = document.getElementById("budget").value;

            let recommendation = "";

            // Recommend a mouse shape

            if (grip === "palm") {

                recommendation = "A comfortable ergonomic mouse with full palm support.";

            } else if (grip === "claw") {

                recommendation = "A mouse with a raised rear hump for claw grip.";

            } else if (grip === "fingertip") {

                recommendation = "A compact mouse designed for fingertip control.";

            } else {

                recommendation = "A versatile mouse suitable for different grip styles.";

            }

            // Recommend a mouse size

            recommendation += " Choose a " + handSize + "-sized mouse.";

            // Recommend a mouse weight

            if (weight === "light") {

                recommendation += " Look for a weight below 60g.";

            } else if (weight === "medium") {

                recommendation += " Look for a weight between 60g and 80g.";

            } else {

                recommendation += " Look for a weight above 80g.";

            }

            // Recommend a connection type

            if (connection === "wired") {

                recommendation += " A wired connection matches your preference.";

            } else if (connection === "wireless") {

                recommendation += " A wireless connection matches your preference.";

            } else {

                recommendation += " Either wired or wireless is suitable.";

            }

            // Consider the user's budget

            if (budget === "low") {

                recommendation += " Focus on affordable mice under £50.";

            } else if (budget === "medium") {

                recommendation += " Look for mice between £50 and £100.";

            } else {

                recommendation += " Consider premium mice above £100.";

            }

            // Display the recommendation

            document.getElementById("mouse-result").textContent =
                recommendation;

        });

        // Reset the recommendation

        document.getElementById("mouse-form").addEventListener("reset", function () {

            document.getElementById("mouse-result").textContent =
                "Your recommended mouse type will appear here.";

        });

    }


    // ========================================
    // Setup Finder functionality
    // ========================================

    const buildSetupButton = document.getElementById("build-setup");

    if (buildSetupButton) {

        buildSetupButton.addEventListener("click", function () {

            // Collect user preferences

            const playstyle = document.getElementById("playstyle").value;
            const budget = document.getElementById("setup-budget").value;
            const equipment = document.getElementById("equipment").value;

            let recommendation = "";

            // Recommend equipment based on playstyle

            if (playstyle === "competitive") {

                recommendation = "Prioritise low latency, fast response times and competitive performance.";

            } else if (playstyle === "casual") {

                recommendation = "Prioritise comfort, affordability and ease of use.";

            } else {

                recommendation = "Choose equipment that balances performance, comfort and versatility.";

            }

            // Recommend equipment based on budget

            if (budget === "low") {

                recommendation += " Focus on affordable equipment with essential features.";

            } else if (budget === "medium") {

                recommendation += " Consider mid-range equipment that offers good value for money.";

            } else if (budget === "high") {

                recommendation += " Consider high-performance equipment with advanced features.";

            } else {

                recommendation += " Consider premium equipment with advanced features and build quality.";

            }

            // Recommend the selected equipment type

            if (equipment === "complete") {

                recommendation += " Your setup should include a gaming mouse, keyboard, headset and monitor.";

            } else if (equipment === "mouse") {

                recommendation += " Look for a comfortable mouse with an accurate sensor and a suitable shape.";

            } else if (equipment === "keyboard") {

                recommendation += " Look for a responsive keyboard with comfortable switches.";

            } else if (equipment === "headset") {

                recommendation += " Look for a comfortable headset with clear directional audio.";

            } else if (equipment === "monitor") {

                if (playstyle === "competitive" && budget !== "low") {

                    recommendation += " Consider a 240Hz or higher refresh rate monitor.";

                } else if (playstyle === "competitive") {

                    recommendation += " Consider an affordable 144Hz or 165Hz monitor.";

                } else {

                    recommendation += " Consider a monitor that balances refresh rate, resolution and image quality.";

                }

            }

            // Display the recommendation

            document.getElementById("setup-result").textContent =
                recommendation;

        });

        // Reset the recommendation

        document.getElementById("setup-form").addEventListener("reset", function () {

            document.getElementById("setup-result").textContent =
                "Your recommended gaming setup will appear here.";

        });

    }


    // ========================================
    // eDPI Calculator functionality
    // ========================================

    const calculateButton = document.getElementById("calculate-edpi");

    if (calculateButton) {

        calculateButton.addEventListener("click", function () {

            // Collect the user's inputs

            const dpi = Number(
                document.getElementById("dpi").value
            );

            const sensitivity = Number(
                document.getElementById("sensitivity").value
            );

            const result = document.getElementById("edpi-result");

            // Validate the user's inputs

            if (!Number.isFinite(dpi) ||
                !Number.isFinite(sensitivity) ||
                dpi <= 0 ||
                !Number.isInteger(dpi) ||
                sensitivity < 0.0001) {

                result.textContent =
                    "Please enter a valid DPI and sensitivity.";

                return;

            }

            // Calculate effective DPI

            const edpi = dpi * sensitivity;

            if (!Number.isFinite(edpi)) {

                result.textContent =
                    "Please enter smaller values.";

                return;

            }

            // Display the calculated result

            result.textContent =
                "Your effective DPI is: " + Number(edpi.toFixed(4));

        });

        // Reset the calculator

        document.getElementById("edpi-form").addEventListener("reset", function () {

            document.getElementById("edpi-result").textContent =
                "Your effective DPI will appear here.";

        });

    }


    // ========================================
    // Sensitivity Converter functionality
    // ========================================

    const convertButton =
        document.getElementById("convert-sensitivity");

    if (convertButton) {

        // Standard game yaw values

        const yawValues = {

            valorant: 0.07,
            cs2: 0.022,
            apex: 0.022,
            overwatch: 0.0066

        };

        // Game display names

        const gameNames = {

            valorant: "Valorant",
            cs2: "Counter-Strike 2",
            apex: "Apex Legends",
            overwatch: "Overwatch 2"

        };

        convertButton.addEventListener("click", function () {

            // Collect user inputs

            const fromGame =
                document.getElementById("from-game").value;

            const toGame =
                document.getElementById("to-game").value;

            const sensitivity = Number(
                document.getElementById("current-sensitivity").value
            );

            const result =
                document.getElementById("converter-result");

            // Validate user inputs

            if (!Number.isFinite(sensitivity) ||
                sensitivity < 0.0001) {

                result.textContent =
                    "Please enter a valid sensitivity.";

                return;

            }

            // Calculate converted sensitivity

            const convertedSensitivity =
                sensitivity * yawValues[fromGame] / yawValues[toGame];

            if (!Number.isFinite(convertedSensitivity)) {

                result.textContent =
                    "Please enter a smaller sensitivity value.";

                return;

            }

            // Display the result

            result.textContent =
                "Your " + gameNames[toGame] +
                " sensitivity is: " +
                Number(convertedSensitivity.toFixed(6));

        });

        // Reset the converter

        document.getElementById("converter-form")
            .addEventListener("reset", function () {

                document.getElementById("converter-result").textContent =
                    "Your converted sensitivity will appear here.";

            });

    }


    // ========================================
    // Contact form validation and feedback
    // ========================================

    const contactForm =
        document.getElementById("contact-form");

    const contactResult =
        document.getElementById("contact-result");

    if (contactForm && contactResult) {

        contactForm.addEventListener("submit", function (event) {

            // Prevent the page from reloading

            event.preventDefault();

            // Collect user inputs

            const name =
                document.getElementById("contact-name").value.trim();

            const message =
                document.getElementById("contact-message").value.trim();

            // Validate the user's message

            if (name.length === 0 || message.length < 10) {

                contactResult.textContent =
                    "Please enter your name and a message containing at least 10 characters.";

                return;

            }

            if (message.length > 500) {

                contactResult.textContent =
                    "Your message must not exceed 500 characters.";

                return;

            }

            // Display the confirmation message

            contactResult.textContent =
                "Thank you, " + name +
                "! Your feedback form has been completed successfully. " +
                "This is a demonstration, so no message has been sent.";

        });

        // Clear old feedback when inputs change

        contactForm.addEventListener("input", function () {

            contactResult.textContent = "";

        });

        // Clear the confirmation when resetting the form

        contactForm.addEventListener("reset", function () {

            contactResult.textContent = "";

        });

    }

});
