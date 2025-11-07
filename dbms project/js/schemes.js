const container = document.getElementById("schemesContainer");
const searchInput = document.getElementById("searchInput");

let schemes = []; // Will store data fetched from backend

// Function to display schemes
function displaySchemes(data) {
  container.innerHTML = "";
  data.forEach(scheme => {
    const card = document.createElement("div");
    card.classList.add("scheme-card");
    card.innerHTML = `
      <h3>${scheme.scheme_name}</h3>
      <p><strong>Scheme ID:</strong> ${scheme.scheme_id}</p>
      <p><strong>Category:</strong> ${scheme.category}</p>
      <p><strong>Eligibility:</strong> ${scheme.eligibility_criteria}</p>
      <p><strong>Start Date:</strong> ${scheme.start_date}</p>
      <p><strong>End Date:</strong> ${scheme.end_date}</p>
      <p><strong>Benefits:</strong> ${scheme.benefit_description}</p>
    `;
    container.appendChild(card);
  });
}

document.getElementById('getDurationBtn').addEventListener('click', () => {
  const schemeId = document.getElementById('schemeId').value.trim();
  if (!schemeId) return alert('Please enter a Scheme ID');

  fetch(`http://localhost:5000/get-remaining-duration/${schemeId}`)
    .then(res => {
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      return res.json();
    })
    .then(data => {
      if (data.remaining_days !== undefined) {
        document.getElementById('result').innerText = 
          `Remaining Duration: ${data.remaining_days} days`;
      } else {
        document.getElementById('result').innerText = data.error || 'Unknown error';
      }
    })
    .catch(err => {
      console.error('Fetch error:', err);
      document.getElementById('result').innerText = 'Error fetching data';
    });
});



// Search filter
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = schemes.filter(
    s =>
      s.scheme_id.toLowerCase().includes(keyword) ||
      s.scheme_name.toLowerCase().includes(keyword) ||
      s.category.toLowerCase().includes(keyword) ||
      s.eligibility_criteria.toLowerCase().includes(keyword) ||
      s.benefit_description.toLowerCase().includes(keyword)
  );
  displaySchemes(filtered);
});

// Fetch schemes from backend
async function fetchSchemes() {
  try {
    const response = await fetch('http://localhost:5000/schemes'); // Update URL if needed
    const data = await response.json();
    schemes = data; // Store fetched data
    displaySchemes(schemes); // Display in container
  } catch (error) {
    console.error("Error fetching schemes:", error);
    container.innerHTML = `<p style="text-align:center;color:red;">Failed to load schemes. Please try again later.</p>`;
  }
}

// Initial fetch
fetchSchemes();

