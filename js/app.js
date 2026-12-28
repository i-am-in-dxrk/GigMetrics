
// ======================================
// GIGMETRICS - EARNINGS CALCULATOR
// ======================================

// Get the calculator form
const earningsForm = document.getElementById("earningsForm");

// Format numbers as Indian Rupees
function formatRupees(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);
}

// Calculate earnings when the form is submitted
earningsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get work details
    const category = document.getElementById("category").value;
    const days = Number(document.getElementById("days").value);
    const hours = Number(document.getElementById("hours").value);
    const dailyIncome = Number(document.getElementById("income").value);
    const demandFactor = Number(document.getElementById("demand").value);

    // Get weekly expenses
    const platformFees = Number(document.getElementById("platform").value);
    const travelExpenses = Number(document.getElementById("travel").value);
    const phoneExpenses = Number(document.getElementById("phone").value);
    const maintenanceExpenses = Number(document.getElementById("maintenance").value);
    const otherExpenses = Number(document.getElementById("other").value);

    // Check that all entered values are valid
    const values = [
        days, hours, dailyIncome, demandFactor,
        platformFees, travelExpenses, phoneExpenses,
        maintenanceExpenses, otherExpenses
    ];

    if (values.some(value => !Number.isFinite(value) || value < 0)) {
        alert("Please enter valid, non-negative numbers.");
        return;
    }

    if (days < 1 || days > 7 || hours <= 0 || hours > 24) {
        alert("Please check your working days and hours.");
        return;
    }

    // Calculate weekly gross earnings
    const weeklyGross = days * dailyIncome * demandFactor;

    // Calculate total weekly expenses
    const weeklyExpenses =
        platformFees +
        travelExpenses +
        phoneExpenses +
        maintenanceExpenses +
        otherExpenses;

    // Calculate estimated weekly net income
    const weeklyNet = weeklyGross - weeklyExpenses;

    // Calculate total weekly working hours
    const weeklyHours = days * hours;

    // Calculate estimated net income per hour
    const hourlyNet = weeklyNet / weeklyHours;

    // Estimate monthly net income
    const monthlyNet = weeklyNet * 4.33;

    // Display results
    document.getElementById("grossResult").textContent =
        formatRupees(weeklyGross);

    document.getElementById("expenseResult").textContent =
        formatRupees(weeklyExpenses);

    document.getElementById("netResult").textContent =
        formatRupees(weeklyNet);

    document.getElementById("hourlyResult").textContent =
        formatRupees(hourlyNet);

    document.getElementById("monthlyResult").textContent =
        formatRupees(monthlyNet);

    document.getElementById("categoryResult").textContent =
        "Work category: " + category;

    // Make the results section visible
    document.getElementById("results").hidden = false;

    // Bring results into view
    document.getElementById("results").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
