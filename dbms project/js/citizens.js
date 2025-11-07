// Get references to DOM elements
const tableBody = document.querySelector("#citizensTable tbody");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("citizenModal");
const closeBtn = document.querySelector(".close");
const details = document.getElementById("citizenDetails");

let citizens = []; // This will store data fetched from backend



let selectedCitizen = null;

// Open Add Citizen Modal
document.getElementById("addCitizenBtn").onclick = () => {
  selectedCitizen = null;
  document.getElementById("formTitle").textContent = "Add Citizen";
  document.getElementById("citizenForm").reset();
  document.getElementById("citizenFormModal").style.display = "block";
};

// Open Edit Citizen Modal
document.getElementById("editCitizenBtn").onclick = () => {
  if (!selectedCitizen) return alert("Select a citizen first!");
  const c = selectedCitizen;
  document.getElementById("formTitle").textContent = "Edit Citizen";
  document.getElementById("citizenId").value = c.citizen_id;
  document.getElementById("firstName").value = c.first_name;
  document.getElementById("lastName").value = c.last_name;
  document.getElementById("dob").value = c.dob;
  document.getElementById("gender").value = c.gender;
  document.getElementById("email").value = c.email;
  document.getElementById("class").value = c.class;
  document.getElementById("college").value = c.clg_name;
  document.getElementById("street").value = c.street;
  document.getElementById("city").value = c.city;
  document.getElementById("state").value = c.state;
  document.getElementById("pincode").value = c.pincode;
  document.getElementById("phone").value = c.contact_no;
  document.getElementById("citizenFormModal").style.display = "block";
};

// Delete Citizen
document.getElementById("deleteCitizenBtn").onclick = async () => {
  if (!selectedCitizen) return alert("Select a citizen first!");
  if (!confirm("Are you sure you want to delete this citizen?")) return;

  await fetch(`http://localhost:5000/citizens/${selectedCitizen.citizen_id}`, { method: "DELETE" });
  citizens = citizens.filter(c => c.citizen_id !== selectedCitizen.citizen_id);
  displayCitizens(citizens);
  selectedCitizen = null;
  document.getElementById("editCitizenBtn").disabled = true;
  document.getElementById("deleteCitizenBtn").disabled = true;
};

// Handle Form Submission (Add/Edit)
document.getElementById("citizenForm").onsubmit = async (e) => {
  e.preventDefault();

  const citizenData = {
    citizen_id: Number(document.getElementById("citizenId").value),
    first_name: document.getElementById("firstName").value,
    last_name: document.getElementById("lastName").value,
    dob: document.getElementById("dob").value,
    gender: document.getElementById("gender").value,
    email: document.getElementById("email").value,
    class_name: document.getElementById("class").value,
    clg_name: document.getElementById("college").value,
    street: document.getElementById("street").value,
    city: document.getElementById("city").value,
    state: document.getElementById("state").value,
    pincode: document.getElementById("pincode").value,
    contact_no: document.getElementById("phone").value
  };

  try {
    let res;
    if (selectedCitizen) {
      // UPDATE
      res = await fetch(`http://localhost:5000/citizens/${selectedCitizen.citizen_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(citizenData)
      });
    } else {
      // CREATE
      res = await fetch(`http://localhost:5000/citizens`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(citizenData)
      });
    }

    const newOrUpdatedCitizen = await res.json();

    if (selectedCitizen) {
      citizens = citizens.map(c => c.citizen_id === selectedCitizen.citizen_id ? newOrUpdatedCitizen : c);
    } else {
      citizens.push(newOrUpdatedCitizen);
    }

    displayCitizens(citizens);
    document.getElementById("citizenFormModal").style.display = "none";

  } catch (error) {
    console.error("Error saving citizen:", error);
    alert(error.message || "Failed to save citizen");
  }
};



  



// Select citizen on row click
// Select citizen on row click (fixed)
tableBody.addEventListener("click", (e) => {
  const tr = e.target.closest("tr");
  if (!tr) return;

  const id = Number(tr.cells[0].textContent);
  selectedCitizen = citizens.find(c => Number(c.citizen_id) === id);

  if (selectedCitizen) {
    document.getElementById("editCitizenBtn").disabled = false;
    document.getElementById("deleteCitizenBtn").disabled = false;

    // highlight selected row for clarity
    tableBody.querySelectorAll("tr").forEach(r => r.classList.remove("selected"));
    tr.classList.add("selected");
  }
});





// Helper function to format ISO DOB to readable format
function formatDOB(isoDate) {
  if (!isoDate) return "-";
  const date = new Date(isoDate);
  return isNaN(date) ? "-" :
    date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Function to display citizens in the table
function displayCitizens(data) {
  tableBody.innerHTML = "";
  data.forEach(c => {
    if (!c) return;
    const formattedDOB = formatDOB(c.dob);
    const row = document.createElement("tr");

    row.innerHTML = `
<td><input type="checkbox" class="rowCheckbox" data-id="${c.citizen_id}"></td>
      <td>${c.citizen_id || '-'}</td>
      <td>${c.first_name || '-'}</td>
      <td>${c.last_name || '-'}</td>
      <td>${formattedDOB}</td>
      <td>${c.gender || '-'}</td>
      <td>${c.email || '-'}</td>
      <td>${c.class_name || c.class || '-'}</td>
      <td>${c.clg_name || '-'}</td>
      <td>${c.street || '-'}</td>
      <td>${c.city || '-'}</td>
      <td>${c.state || '-'}</td>
      <td>${c.pincode || '-'}</td>
      <td>${c.contact_no || '-'}</td>
    `;
    tableBody.appendChild(row);
  });
}




// Function to show modal with citizen details
function showModal(citizen) {
  if (!citizen) return;
  const formattedDOB = formatDOB(citizen.dob);
  details.innerHTML = `
    <strong>First Name:</strong> ${citizen.first_name || '-'}<br>
    <strong>Last Name:</strong> ${citizen.last_name || '-'}<br>
    <strong>DOB:</strong> ${formattedDOB}<br>
    <strong>Gender:</strong> ${citizen.gender || '-'}<br>
    <strong>Email:</strong> ${citizen.email || '-'}<br>
    <strong>Class:</strong> ${citizen.class_name || citizen.class || '-'}<br>
    <strong>College:</strong> ${citizen.clg_name || '-'}<br>
    <strong>Address:</strong> ${citizen.street || '-'}, ${citizen.city || '-'}, ${citizen.state || '-'} - ${citizen.pincode || '-'}<br>
    <strong>Contact:</strong> ${citizen.contact_no || '-'}
  `;
  modal.style.display = "block";
}


// Close modal events
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = event => { if (event.target == modal) modal.style.display = "none"; };

// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = citizens.filter(c =>
    c.first_name.toLowerCase().includes(keyword) ||
    c.last_name.toLowerCase().includes(keyword) ||
    c.city.toLowerCase().includes(keyword) ||
    c.citizen_id.toString().includes(keyword)
  );
  displayCitizens(filtered);
});

document.getElementById("editCitizenBtn").onclick = () => {
  const checked = document.querySelectorAll(".rowCheckbox:checked");
  if (checked.length !== 1) return alert("Please select exactly one citizen to edit.");

  const citizenId = Number(checked[0].dataset.id);

  selectedCitizen = citizens.find(c => Number(c.citizen_id) === citizenId);
  if (!selectedCitizen) return alert("Selected citizen not found!");

  // Populate modal
  const c = selectedCitizen;
  document.getElementById("formTitle").textContent = "Edit Citizen";
  document.getElementById("citizenId").value = c.citizen_id;
  document.getElementById("firstName").value = c.first_name;
  document.getElementById("lastName").value = c.last_name;
  document.getElementById("dob").value = c.dob;
  document.getElementById("gender").value = c.gender;
  document.getElementById("email").value = c.email;
  document.getElementById("class").value = c.class_name || c.class;
  document.getElementById("college").value = c.clg_name;
  document.getElementById("street").value = c.street;
  document.getElementById("city").value = c.city;
  document.getElementById("state").value = c.state;
  document.getElementById("pincode").value = c.pincode;
  document.getElementById("phone").value = c.contact_no;

  document.getElementById("citizenFormModal").style.display = "block";
};



// Fetch citizens from backend
async function fetchCitizens() {
  try {
    const response = await fetch('http://localhost:5000/citizens');
    const data = await response.json();
    citizens = data.filter(c => c && c.citizen_id); // remove undefined entries
    displayCitizens(citizens);
  } catch (error) {
    console.error("Error fetching citizens:", error);
    tableBody.innerHTML = `<tr><td colspan="14">Failed to load citizens</td></tr>`;
  }
}

document.getElementById("deleteCitizenBtn").onclick = async () => {
  // Get all checked checkboxes
  const checked = document.querySelectorAll(".rowCheckbox:checked");

  if (checked.length === 0) return alert("Please select at least one citizen to delete.");

  if (!confirm(`Are you sure you want to delete ${checked.length} citizen(s)?`)) return;

  const idsToDelete = Array.from(checked).map(cb => Number(cb.dataset.id));

  try {
    // Delete each citizen from backend
    for (let id of idsToDelete) {
      await fetch(`http://localhost:5000/citizens/${id}`, { method: "DELETE" });
    }

    // Remove deleted citizens from frontend array
    citizens = citizens.filter(c => !idsToDelete.includes(Number(c.citizen_id)));

    // Refresh the table
    displayCitizens(citizens);

  } catch (error) {
    console.error("Error deleting citizens:", error);
    alert("Failed to delete some citizens.");
  }
};



// Initial fetch
fetchCitizens();

