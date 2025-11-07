const tableBody = document.querySelector("#auditTable tbody");
const searchInput = document.getElementById("searchInput");

let logs = []; // Will store data fetched from backend

// Function to display audit logs in the table
function displayLogs(data) {
  tableBody.innerHTML = "";
  data.forEach(log => {
    let actionClass =
      log.action === "INSERT"
        ? "action-insert"
        : log.action === "UPDATE"
        ? "action-update"
        : "action-delete";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${log.log_id}</td>
      <td class="${actionClass}">${log.action}</td>
      <td>${log.table_name}</td>
      <td>${log.action_date}</td>
      <td>${log.performed_officer_id}</td>
      <td>${log.action_timestamp}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = logs.filter(
    log =>
      log.log_id.toLowerCase().includes(keyword) ||
      log.action.toLowerCase().includes(keyword) ||
      log.table_name.toLowerCase().includes(keyword) ||
      log.performed_officer_id.toLowerCase().includes(keyword)
  );
  displayLogs(filtered);
});

// Fetch audit logs from backend
async function fetchLogs() {
  try {
    const response = await fetch('http://localhost:5000/audit'); // Update URL if needed
    const data = await response.json();
    logs = data; // Store fetched data
    displayLogs(logs); // Display in table
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:red;">Failed to load audit logs. Please try again later.</td></tr>`;
  }
}

// Initial fetch
fetchLogs();
