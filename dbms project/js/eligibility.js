const tableBody = document.querySelector("#eligibilityTable tbody");
const searchInput = document.getElementById("searchInput");

let eligibility = []; // Will store data fetched from backend

// Function to display eligibility records in the table
function displayEligibility(data) {
  tableBody.innerHTML = "";
  data.forEach(e => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${e.eligibility_id}</td>
      <td>${e.citizen_id}</td>
      <td>${e.scheme_id}</td>
      <td style="color:${e.status === 'Eligible' ? 'green' : 'red'};font-weight:bold;">${e.status}</td>
      <td>${e.checked_date}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Eligibility check button handler

document.addEventListener("DOMContentLoaded", () => {
  const checkBtn = document.getElementById("checkEligibility");
  const incomeInput = document.getElementById("income");
  const marksInput = document.getElementById("marks");
  const resultDiv = document.getElementById("eligibilityResult");

  if (!checkBtn) return; // Prevent running on wrong page

  checkBtn.addEventListener("click", async () => {
    const income = incomeInput.value.trim();
    const marks = marksInput.value.trim();

    if (!income || !marks) {
      resultDiv.innerHTML = "<span style='color:red;'>Please enter both income and marks.</span>";
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/check_eligibility?income=${income}&marks=${marks}`);
      const data = await response.json();

      if (data.result) {
        resultDiv.innerHTML = `<span style='color:green; font-weight:bold;'>Eligibility Result: ${data.result}</span>`;
      } else if (data.error) {
        resultDiv.innerHTML = `<span style='color:red;'>Error: ${data.error}</span>`;
      } else {
        resultDiv.innerHTML = "<span style='color:red;'>Unexpected response.</span>";
      }
    } catch (err) {
      console.error("Error fetching eligibility:", err);
      resultDiv.innerHTML = "<span style='color:red;'>Server error. Please try again.</span>";
    }
  });
});



// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = eligibility.filter(
    e =>
      e.eligibility_id.toLowerCase().includes(keyword) ||
      e.citizen_id.toString().toLowerCase().includes(keyword) ||
      e.scheme_id.toLowerCase().includes(keyword) ||
      e.status.toLowerCase().includes(keyword) ||
      e.checked_date.toLowerCase().includes(keyword)
  );
  displayEligibility(filtered);
});

// Fetch eligibility from backend
async function fetchEligibility() {
  try {
    const response = await fetch('http://localhost:5000/eligibility'); // Update URL if needed
    const data = await response.json();
    eligibility = data; // Store fetched data
    displayEligibility(eligibility); // Display in table
  } catch (error) {
    console.error("Error fetching eligibility data:", error);
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:red;">Failed to load eligibility data. Please try again later.</td></tr>`;
  }
}

// Initial fetch
fetchEligibility();


