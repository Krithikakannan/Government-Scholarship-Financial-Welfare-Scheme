const tableBody = document.querySelector("#benefitsTable tbody");
const searchInput = document.getElementById("searchInput");

let benefits = []; // Will store data fetched from backend

// Function to display benefits in the table
function displayBenefits(data) {
  tableBody.innerHTML = "";
  data.forEach(b => {
    const row = document.createElement("tr");
    let statusClass =
      b.payment_status === "Paid"
        ? "status-paid"
        : b.payment_status === "Not Paid"
        ? "status-pending"
        : "status-na";

    row.innerHTML = `
      <td>${b.benefit_id}</td>
      <td>${b.application_id}</td>
      <td>${parseFloat(b.benefit_amt).toFixed(2)}</td>
      <td>${b.benefit_status}</td>
      <td class="${statusClass}">${b.payment_status}</td>
      <td>${b.installment_no}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = benefits.filter(
    b =>
      b.benefit_id.toLowerCase().includes(keyword) ||
      b.application_id.toLowerCase().includes(keyword) ||
      b.payment_status.toLowerCase().includes(keyword) ||
      b.benefit_status.toLowerCase().includes(keyword)
  );
  displayBenefits(filtered);
});

// Fetch benefits from backend
async function fetchBenefits() {
  try {
    const response = await fetch('http://localhost:5000/benefits'); // Update URL if needed
    const data = await response.json();
    benefits = data; // Store fetched data
    displayBenefits(benefits); // Display in table
  } catch (error) {
    console.error("Error fetching benefits:", error);
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:red;">Failed to load benefits. Please try again later.</td></tr>`;
  }
}

// Initial fetch
fetchBenefits();
