// SERVICE DATA

const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

// HTML ELEMENTS

const serviceTable = document.getElementById("service-table");
const statusFilter = document.getElementById("status-filter");

const incidentForm = document.getElementById("incident-form");
const serviceSelect = document.getElementById("service");
const incidentSummary = document.getElementById("incident-summary");

const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");
const formMessage = document.getElementById("form-message");

// DISPLAY SERVICES

function displayServices(filter = "All statuses") {

    serviceTable.innerHTML = "";

    const filteredServices = services.filter(service => {
        return filter === "All statuses" ||
               service.status === filter;
    });

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = service.name;

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");
        badge.className = "badge " + service.status;
        badge.textContent = service.status;

        statusCell.appendChild(badge);

        const updateCell = document.createElement("td");
        updateCell.textContent = service.update;

        row.appendChild(nameCell);
        row.appendChild(statusCell);
        row.appendChild(updateCell);

        serviceTable.appendChild(row);

    });

}

// UPDATE COUNTS

function updateCounts() {

    document.getElementById("operational-count").textContent =
        services.filter(s => s.status === "Operational").length;

    document.getElementById("degraded-count").textContent =
        services.filter(s => s.status === "Degraded").length;

    document.getElementById("outage-count").textContent =
        services.filter(s => s.status === "Outage").length;

}

// FILTER EVENT

statusFilter.addEventListener("change", function() {

    displayServices(statusFilter.value);

});

// INCIDENT FORM VALIDATION

incidentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "";

    const selectedService = serviceSelect.value;
    const summary = incidentSummary.value.trim();

    let isValid = true;

    // Validate service selection

    const validService = services.some(service =>
        service.name === selectedService
    );

    if (!validService) {

        serviceError.textContent = "Please select a valid service.";
        isValid = false;

    }

    // Validate incident summary

    if (summary.length === 0) {

        summaryError.textContent =
            "Incident summary cannot be empty.";

        isValid = false;

    } else if (summary.length < 10 || summary.length > 120) {

        summaryError.textContent =
            "Summary must contain 10–120 characters.";

        isValid = false;

    }

    // SUCCESS MESSAGE

    if (isValid) {

        formMessage.textContent =
            "Demo report accepted for " + selectedService + ".";

        formMessage.className = "success";

        incidentForm.reset();

    }

});

// INITIAL LOAD

displayServices();
updateCounts();
