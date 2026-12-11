let total = 0;
let safe = 0;
let flagged = 0;

const form = document.getElementById("transactionForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const location = document.getElementById("location").value;
    const device = document.getElementById("device").value;
    const time = document.getElementById("time").value;
    const frequency = document.getElementById("frequency").value;

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid transaction amount.");
        return;
    }

    let score = 0;
    let reasons = [];

    if (amount > 10000) {
        score += 25;
        reasons.push("Unusually high transaction amount.");
    }
    if (device === "unknown") {
        score += 25;
        reasons.push("Transaction made from an unknown device.");
    }

    const hour = Number(time.split(":")[0]);
    if (hour >= 0 && hour < 5) {
        score += 20;
        reasons.push("Transaction occurred at an unusual time.");
    }
    if (location === "Other") {
        score += 20;
        reasons.push("Transaction originated from a new location.");
    }
    if (frequency === "multiple") {
        score += 10;
        reasons.push("Multiple transactions detected in a short period.");
    }

    let status;
    let statusClass;

    if (score >= 60) {
        status = "HIGH RISK — FLAGGED";
        statusClass = "danger";
        flagged++;
    } else if (score >= 30) {
        status = "SUSPICIOUS ACTIVITY";
        statusClass = "suspicious";
        flagged++;
    } else {
        status = "LOW RISK — SAFE";
        statusClass = "safe";
        safe++;
    }

    total++;

    const result = document.getElementById("result");
    result.classList.remove("hidden");
    document.getElementById("score").textContent = score + "/100";

    const statusElement = document.getElementById("status");
    statusElement.textContent = status;
    statusElement.className = statusClass;

    const progress = document.getElementById("progressBar");
    progress.style.width = score + "%";
    progress.style.background = score >= 60 ? "#c65d55" : score >= 30 ? "#c88742" : "#4a9b70";

    const reasonsList = document.getElementById("reasons");
    reasonsList.innerHTML = "";
    if (reasons.length === 0) {
        reasons.push("No unusual activity detected.");
    }
    reasons.forEach(function(reason) {
        const li = document.createElement("li");
        li.textContent = reason;
        reasonsList.appendChild(li);
    });

    document.getElementById("total").textContent = total;
    document.getElementById("safe").textContent = safe;
    document.getElementById("flagged").textContent = flagged;

    const row = document.createElement("tr");
    const values = [
        "₹" + amount.toLocaleString("en-IN"),
        location,
        score + " / 100",
        status
    ];

    values.forEach(function(value, index) {
        const cell = document.createElement("td");
        cell.textContent = value;
        if (index === 3) cell.className = statusClass;
        row.appendChild(cell);
    });

    document.getElementById("historyBody").prepend(row);
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
