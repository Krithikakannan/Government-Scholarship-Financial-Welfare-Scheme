// Get references to DOM elements
const tableBody = document.getElementById("applicationsTableBody");
const searchInput = document.getElementById("searchInput");

let applications = []; // This will store data fetched from the backend

// Function to display applications in the table
function displayApplications(data) {
  tableBody.innerHTML = ""; // Clear existing rows

  data.forEach(app => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${app.application_id}</td>
      <td>${app.scheme_id}</td>
      <td>${app.citizen_id}</td>
      <td>${app.officer_id}</td>
      <td>${app.application_date}</td>
      <td class="${
        app.application_status === "Approved"
          ? "status-approved"
          : app.application_status === "Pending"
          ? "status-pending"
          : "status-rejected"
      }">${app.application_status}</td>
      <td>${app.submitted_docs}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search filter function
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = applications.filter(app =>
    app.application_id.toLowerCase().includes(keyword) ||
    app.application_status.toLowerCase().includes(keyword)
  );
  displayApplications(filtered);
});

// Fetch applications from backend
async function fetchApplications() {
  try {
    const response = await fetch('http://localhost:5000/applications'); // Update URL if needed
    const data = await response.json();
    applications = data; // Store fetched data
    displayApplications(applications); // Display data in table
  } catch (error) {
    console.error("Error fetching applications:", error);
    tableBody.innerHTML = `<tr><td colspan="7">Failed to load applications. Please try again later.</td></tr>`;
  }
}

// Initial fetch
fetchApplications();
