function checkSymptoms() {

    const input = document.getElementById("symptoms").value.toLowerCase();

    let result = "";
    let medicine = "";
    let remedy = "";
    let warning = "";

    // Fever related
    if (input.includes("fever") || input.includes("temperature") || input.includes("body hot")) {
        result = "Possible viral fever or infection.";
        medicine = "Paracetamol, stay hydrated";
        remedy = "Rest, drink warm fluids, cold sponge if fever rises.";
        warning = "⚠ Consult doctor if fever exceeds 102°F or lasts more than 2–3 days.";
    }

    // Cold & cough related
    else if (input.includes("cough") || input.includes("cold") || input.includes("sneezing") || input.includes("runny nose")) {
        result = "Possible common cold or respiratory infection.";
        medicine = "Cough syrup, antihistamine tablets";
        remedy = "Steam inhalation and drink warm fluids.";
        warning = "⚠ See doctor if breathing difficulty occurs.";
    }

    // Head pain related
    else if (input.includes("headache") || input.includes("head pain") || input.includes("migraine")) {
        result = "Possible stress headache or migraine.";
        medicine = "Paracetamol";
        remedy = "Rest in a dark quiet room and hydrate.";
        warning = "⚠ Seek help if pain is severe or frequent.";
    }

    // Stomach issues
    else if (input.includes("stomach") || input.includes("acidity") || input.includes("gas") || input.includes("indigestion")) {
        result = "Possible acidity or indigestion.";
        medicine = "Antacid tablets";
        remedy = "Drink ginger tea and avoid oily food.";
        warning = "⚠ See doctor if pain becomes severe.";
    }

    // Skin irritation
    else if (input.includes("rash") || input.includes("itching") || input.includes("skin irritation")) {
        result = "Possible skin allergy.";
        medicine = "Antihistamine tablets";
        remedy = "Apply aloe vera gel and avoid allergens.";
        warning = "⚠ Consult doctor if rash spreads.";
    }

    // UNKNOWN SYMPTOMS HANDLING
    else {
        result = "Symptoms do not match common conditions.";
        medicine = "Avoid self-medication.";
        remedy = "Rest, hydrate, and monitor symptoms.";
        warning = "⚠ Please consult a doctor for proper diagnosis.";
    }

    document.getElementById("result").innerText = result;
    document.getElementById("medicine").innerText = medicine;
    document.getElementById("remedy").innerText = remedy;
    document.getElementById("warning").innerText = warning;
}


// 📍 FIND NEARBY HOSPITALS
function findHospitals() {

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const mapsURL = `https://www.google.com/maps/search/hospitals/@${lat},${lon},15z`;

            window.open(mapsURL, "_blank");

        }, () => {
            alert("Location permission denied. Please allow location access.");
        });

    } else {
        alert("Geolocation is not supported by this browser.");
    }
}
