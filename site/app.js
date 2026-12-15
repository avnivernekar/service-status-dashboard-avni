// SERVICE DATA - RELEASE V2
const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Operational",
    update: "Payment confirmations are back to normal."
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
const incidentStatus = document.getElementById("status");
const incidentDescription = document.getElementById("description");
const formMessage = document.getElementById("form-message");

// DISPLAY SERVICES
function displayServices(filter = "All statuses") {

  serviceTable.innerHTML = "";

  const filteredServices = services.filter(service => {
    return filter === "All statuses" ||
           service.status === filter;
  });

  // SHOW MESSAGE WHEN NO SERVICES MATCH
  if (filteredServices.length === 0) {

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 3;
    cell.textContent = "No services match this status.";

    row.appendChild(cell);
    serviceTable.appendChild(row);

    return;
  }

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

// INCIDENT FORM SUBMISSION
incidentForm.addEventListener("submit", function(event) {

  event.preventDefault();

  formMessage.textContent = "";
  formMessage.className = "";

  const selectedService = serviceSelect.value;
  const selectedStatus = incidentStatus.value;
  const description = incidentDescription.value.trim();

  // VALIDATE SERVICE
  const service = services.find(s => s.name === selectedService);

  if (!service) {
    formMessage.textContent = "Please select a valid service.";
    formMessage.className = "error";
    return;
  }

  // VALIDATE STATUS
  if (!["Operational", "Degraded", "Outage"].includes(selectedStatus)) {
    formMessage.textContent = "Please select a valid incident status.";
    formMessage.className = "error";
    return;
  }

  // VALIDATE DESCRIPTION
  if (description.length < 10 || description.length > 120) {
    formMessage.textContent =
      "Description must contain 10 to 120 characters.";
    formMessage.className = "error";
    return;
  }

  // UPDATE SERVICE
  service.status = selectedStatus;
  service.update = description;

  // REFRESH DASHBOARD
  displayServices(statusFilter.value);
  updateCounts();

  // SUCCESS MESSAGE
  formMessage.textContent =
    "Incident successfully reported for " + selectedService + ".";

  formMessage.className = "success";

  incidentForm.reset();

});

// INITIAL LOAD
displayServices();
updateCounts();
