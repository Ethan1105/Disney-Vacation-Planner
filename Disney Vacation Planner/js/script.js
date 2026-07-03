const calculateButton = document.getElementById("calculateBtn")

calculateButton.addEventListener("click", calculateVacation);

window.onload = loadSavedTrip;

function calculateVacation() {

    const adults = Number(document.getElementById("adults").value);
    const children = Number(document.getElementById("children").value);
    const days = Number(document.getElementById("days").value);

    const checkInDate = new Date(document.getElementById("checkin").value);
    const today = new Date();

    const diningPlan = document.getElementById("dining").checked;

    const resortPrice = Number(document.getElementById("resort").value);

    const resortName =
        document.getElementById("resort").options[
            document.getElementById("resort").selectedIndex
        ].text;

    const park = document.getElementById("park").value;
    const destination = document.getElementById("destination").value;

    const timeDifference = checkInDate - today;
    const daysUntilTrip = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

    const total =
        adults * 150 * days +
        children * 120 * days +
        resortPrice * days +
        (diningPlan ? (adults + children) * days * 75 : 0);

    document.getElementById("result").textContent =
        `Estimated Cost: $${total.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    document.getElementById("summary").innerHTML = `
        <h3>Trip Summary</h3>
        <p>Destination: ${destination}</p>
        <p>Park: ${park}</p>
        <p>Resort: ${resortName}</p>
        <p>Adults: ${adults}</p>
        <p>Children: ${children}</p>
        <p>Days: ${days}</p>
        <p>Dining Plan: ${diningPlan ? "Yes" : "No"}</p>
    `;

    const countdown = document.getElementById("countdown");

    if (daysUntilTrip <= 30) {
        countdown.textContent = "🎉 Your Disney adventure is almost here! 🏰";

        confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
        });

    } else {
        countdown.textContent =
            `Your Disney vacation starts in ${daysUntilTrip} day(s)!`;
    }

    saveTrip();
}


function saveTrip() {
    localStorage.setItem("adults", document.getElementById("adults").value);
    localStorage.setItem("children", document.getElementById("children").value);
    localStorage.setItem("days", document.getElementById("days").value);
    localStorage.setItem("checkin", document.getElementById("checkin").value);
    localStorage.setItem("destination", document.getElementById("destination").value);
    localStorage.setItem("park", document.getElementById("park").value);
    localStorage.setItem("resort", document.getElementById("resort").value);
    localStorage.setItem("dining", document.getElementById("dining").checked);
}


function loadSavedTrip() {

    const adults = localStorage.getItem("adults");
    const children = localStorage.getItem("children");
    const days = localStorage.getItem("days");
    const checkin = localStorage.getItem("checkin");
    const destination = localStorage.getItem("destination");
    const park = localStorage.getItem("park");
    const resort = localStorage.getItem("resort");
    const dining = localStorage.getItem("dining");

    if (adults !== null) document.getElementById("adults").value = adults;
    if (children !== null) document.getElementById("children").value = children;
    if (days !== null) document.getElementById("days").value = days;
    if (checkin !== null) document.getElementById("checkin").value = checkin;
    if (destination !== null) document.getElementById("destination").value = destination;
    if (park !== null) document.getElementById("park").value = park;
    if (resort !== null) document.getElementById("resort").value = resort;

    if (dining !== null) {
        document.getElementById("dining").checked = (dining === "true");
    }
}