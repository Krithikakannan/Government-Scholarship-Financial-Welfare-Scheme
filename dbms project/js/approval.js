const tableBody = document.querySelector("#approvalTable tbody");
const searchInput = document.getElementById("searchInput");

let approvals = []; // This will store data fetched from backend

// Function to display approval records in the table
function displayApprovals(data) {
  tableBody.innerHTML = "";
  data.forEach(a => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${a.approval_id}</td>
      <td>${a.officer_id}</td>
      <td>${a.application_id}</td>
      <td>${a.eligibility_id}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = approvals.filter(
    a =>
      a.approval_id.toLowerCase().includes(keyword) ||
      a.officer_id.toLowerCase().includes(keyword) ||
      a.application_id.toLowerCase().includes(keyword) ||
      a.eligibility_id.toLowerCase().includes(keyword)
  );
  displayApprovals(filtered);
});

// Fetch approvals from backend
async function fetchApprovals() {
  try {
    const response = await fetch('http://localhost:5000/approvals'); // Update URL if needed
    const data = await response.json();
    approvals = data; // Store fetched data
    displayApprovals(approvals); // Display in table
  } catch (error) {
    console.error("Error fetching approval data:", error);
    tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:red;">Failed to load approvals. Please try again later.</td></tr>`;
  }
}

// Initial fetch
fetchApprovals();
