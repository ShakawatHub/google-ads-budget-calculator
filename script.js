
const form = document.getElementById("calculatorForm");
const error = document.getElementById("error");

const outputIds = [
    "clicks",
    "conversions",
    "cpa",
    "revenue",
    "roas",
    "net"
];

function setOutput(id, value) {
    document.getElementById(id).textContent = value;
}

function clearResults() {
    outputIds.forEach(id => setOutput(id, "—"));
}

function calculateResults() {
    error.textContent = "";

    const budget = document.getElementById("budget").valueAsNumber;
    const cpc = document.getElementById("cpc").valueAsNumber;
    const conversionRate = document.getElementById("conversionRate").valueAsNumber;
    const conversionValue = document.getElementById("conversionValue").valueAsNumber;
    const currency = document.getElementById("currency").value;

    const values = [
        budget,
        cpc,
        conversionRate,
        conversionValue
    ];

    if (
        !form.checkValidity() ||
        !values.every(Number.isFinite) ||
        budget <= 0 ||
        cpc <= 0 ||
        conversionRate < 0 ||
        conversionRate > 100 ||
        conversionValue < 0
    ) {
        clearResults();
        error.textContent = "Please enter valid campaign values.";
        return;
    }

    const clicks = budget / cpc;
    const conversions = clicks * (conversionRate / 100);

    const cpa = conversions > 0
        ? budget / conversions
        : null;

    const revenue = conversions * conversionValue;
    const roas = revenue / budget;
    const net = revenue - budget;

    const results = [clicks, conversions, revenue, roas, net];

    if (
        !results.every(Number.isFinite) ||
        (cpa !== null && !Number.isFinite(cpa))
    ) {
        clearResults();
        error.textContent = "The values are too large to calculate.";
        return;
    }

    const money = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    const number = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2
    });

    setOutput("clicks", number.format(clicks));
    setOutput("conversions", number.format(conversions));

    setOutput(
        "cpa",
        cpa === null ? "N/A" : money.format(cpa)
    );

    setOutput("revenue", money.format(revenue));
    setOutput("roas", roas.toFixed(2) + "x");
    setOutput("net", money.format(net));
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    calculateResults();
});

form.addEventListener("input", calculateResults);

form.addEventListener("reset", function() {
    setTimeout(calculateResults, 0);
});

calculateResults();
