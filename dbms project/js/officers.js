document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("officersContainer");
  const searchInput = document.getElementById("searchInput");

  let officers = []; // Will store data fetched from backend

  // Function to display officer cards
  function displayOfficers(data) {
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = `<p style="text-align:center;color:gray;">No officers found.</p>`;
      return;
    }

    data.forEach(o => {
      const card = document.createElement("div");
      card.classList.add("officer-card");
      card.innerHTML = `
        <h3>${o.first_name} ${o.last_name}</h3>
        <p><strong>ID:</strong> ${o.officer_id}</p>
        <p><strong>Designation:</strong> ${o.designation}</p>
        <p><strong>Department:</strong> ${o.department}</p>
        <p><strong>Contact:</strong> ${o.contact_no}</p>
      `;
      container.appendChild(card);
    });
  }

  // Search filter
  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase().trim();
    const filtered = officers.filter(
      o =>
        o.first_name.toLowerCase().includes(keyword) ||
        o.last_name.toLowerCase().includes(keyword) ||
        o.designation.toLowerCase().includes(keyword) ||
        o.department.toLowerCase().includes(keyword) ||
        o.officer_id.toLowerCase().includes(keyword)
    );
    displayOfficers(filtered);
  });

  // Fetch officers from backend
  async function fetchOfficers() {
    try {
      const response = await fetch('http://localhost:5000/officers'); // Update URL if needed
      const data = await response.json();
      officers = data; // Store fetched data
      displayOfficers(officers); // Display in container
    } catch (error) {
      console.error("Error fetching officers:", error);
      container.innerHTML = `<p style="text-align:center;color:red;">Failed to load officers. Please try again later.</p>`;
    }
  }

  // Initial fetch
  fetchOfficers();
});
