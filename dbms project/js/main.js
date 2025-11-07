// =============================
// GSFWS MAIN DASHBOARD SCRIPT
// =============================

// =============================
// LOGIN FUNCTIONALITY (with roles)
// =============================
if (document.getElementById("loginForm")) {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const user = storedUsers.find(
      u => u.email.trim().toLowerCase() === email && u.password.trim() === password
    );

    if (user) {
      alert(`✅ Welcome back, ${user.name}!`);
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      window.location.href = "index.html";
    } else {
      alert("❌ Invalid email or password. Please try again!");
    }
  });
}

// =============================
// SIGN-UP FUNCTIONALITY (with roles)
// =============================
if (document.getElementById("signupForm")) {
  const signupForm = document.getElementById("signupForm");

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();
    const role = document.getElementById("signupRole").value;

    if (!name || !email || !password || !role) {
      alert("⚠️ Please fill out all fields and select a role!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find(u => u.email.trim().toLowerCase() === email);

    if (existingUser) {
      alert("⚠️ User with this email already exists. Try logging in instead!");
    } else {
      users.push({ name, email, password, role });
      localStorage.setItem("users", JSON.stringify(users));
      alert("✅ Sign-up successful! Please login to continue.");
      window.location.href = "login.html";
    }
  });
}

// =============================
// AUTO-REDIRECT LOGIC
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const currentPage = window.location.pathname.split("/").pop();

  if (!currentUser && currentPage === "index.html") {
    window.location.href = "login.html";
    return;
  }

  if (currentUser && (currentPage === "login.html" || currentPage === "signup.html")) {
    window.location.href = "index.html";
    return;
  }

  if (currentUser && currentPage === "index.html") {
    initializeDashboard(currentUser);
  }
});

// =============================
// DASHBOARD INITIALIZATION
// =============================
async function initializeDashboard(user) {
  // ===== Fetch counts dynamically from backend =====
  try {
    const [
      citizensData,
      applicationsData,
      benefitsData,
      eligibilityData,
      officersData
    ] = await Promise.all([
      fetch('http://localhost:5000/citizens').then(res => res.json()),
      fetch('http://localhost:5000/applications').then(res => res.json()),
      fetch('http://localhost:5000/benefits').then(res => res.json()),
      fetch('http://localhost:5000/eligibility').then(res => res.json()),
      fetch('http://localhost:5000/officers').then(res => res.json())
    ]);

    const citizenCount = citizensData.length;
    const applicationCount = applicationsData.length;
    const benefitCount = benefitsData.filter(b => b.payment_status === "Paid").length;
    const eligibleCount = eligibilityData.filter(e => e.status === "Eligible").length;
    const officerCount = officersData.length;

    // ===== Update Dashboard =====
    const setCount = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.textContent = count;
    };
    setCount("citizenCount", citizenCount);
    setCount("applicationCount", applicationCount);
    setCount("benefitCount", benefitCount);
    setCount("eligibleCount", eligibleCount);
    setCount("officerCount", officerCount);

    // ===== Animate Counts =====
    function animateValue(id, start, end, duration) {
      const el = document.getElementById(id);
      if (!el) return;
      let startTime = null;
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        el.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }

    ["citizenCount", "applicationCount", "benefitCount", "eligibleCount", "officerCount"]
      .forEach((id, i) => animateValue(id, 0, document.getElementById(id)?.textContent || 0, 1000 + i * 100));

  } catch (err) {
    console.error("Error fetching dashboard data:", err);
  }

  // ===== Welcome Message =====
  const header = document.querySelector("header h1");
  if (header) {
    header.innerHTML = `Welcome, <span style="color:#2563eb">${user.name}</span> (${user.role.toUpperCase()})`;
  }

 
  // =============================
// GSFWS MAIN DASHBOARD SCRIPT
// =============================

// =============================
// LOGIN FUNCTIONALITY (with roles)
// =============================
if (document.getElementById("loginForm")) {
  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = storedUsers.find(u =>
      u.email.trim().toLowerCase() === email && u.password.trim() === password
    );

    if (user) {
      alert(`✅ Welcome back, ${user.name}!`);
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      window.location.href = "index.html";
    } else {
      alert("❌ Invalid email or password. Please try again!");
    }
  });
}

// =============================
// SIGN-UP FUNCTIONALITY (with roles)
// =============================
if (document.getElementById("signupForm")) {
  const signupForm = document.getElementById("signupForm");
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();
    const role = document.getElementById("signupRole").value;

    if (!name || !email || !password || !role) {
      alert("⚠️ Please fill out all fields and select a role!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find(u => u.email.trim().toLowerCase() === email);

    if (existingUser) {
      alert("⚠️ User with this email already exists. Try logging in instead!");
    } else {
      users.push({ name, email, password, role });
      localStorage.setItem("users", JSON.stringify(users));
      alert("✅ Sign-up successful! Please login to continue.");
      window.location.href = "login.html";
    }
  });
}

// =============================
// AUTO-REDIRECT + DASHBOARD INIT + ROLE CHECK
// =============================
document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const page = window.location.pathname.split("/").pop();

  // Redirect if not logged in
  if (!user && page !== "login.html" && page !== "signup.html") {
    window.location.href = "login.html";
    return;
  }

  // Redirect logged-in users away from login/signup
  if (user && (page === "login.html" || page === "signup.html")) {
    window.location.href = "index.html";
    return;
  }

  // If dashboard page → initialize it
  if (user && page === "index.html") {
    initializeDashboard(user);
  }

  // ===== ROLE-BASED ACCESS CONTROL =====
  if (user) {
    const role = user.role;

    const accessRules = {
      citizen: ["index.html", "citizens.html","applications.html", "benefits.html", "schemes.html"],
      officer: ["index.html", "citizens.html", "applications.html", "eligibility.html", "approval.html"],
      admin: [
        "index.html", "citizens.html", "applications.html", "officers.html",
        "schemes.html", "benefits.html", "eligibility.html", "approval.html", "audit.html"
      ]
    };

    const allowedPages = accessRules[role] || [];

    if (!allowedPages.includes(page)) {
      alert(`⛔ Access Denied! ${role.toUpperCase()}s cannot access this page.`);
      window.location.href = "index.html";
    }

    // ===== HIDE SIDEBAR LINKS (if sidebar exists) =====
    const sidebarLinks = document.querySelectorAll(".sidebar a");
    if (sidebarLinks.length) {
      sidebarLinks.forEach(link => {
        const href = link.getAttribute("href");

        if (role === "citizen" && ["approval.html", "eligibility.html", "audit.html"].includes(href)) {
          link.parentElement.style.display = "none";
        }

        if (role === "officer" && ["benefits.html", "schemes.html", "audit.html"].includes(href)) {
          link.parentElement.style.display = "none";
        }
      });
    }
  }
});
}




// =============================
// ROLE-BASED PAGE ACCESS CONTROL (APPLIES TO ALL PAGES)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const currentPage = window.location.pathname.split("/").pop();

  // If not logged in → redirect to login
  if (!currentUser && currentPage !== "login.html" && currentPage !== "signup.html") {
    window.location.href = "login.html";
    return;
  }

  // Role-based access control
  if (currentUser) {
    const role = currentUser.role;

    // Define access permissions per role
    const accessRules = {
      citizen: ["index.html", "citizens.html","applications.html", "benefits.html", "schemes.html"],
      officer: ["index.html", "citizens.html", "applications.html", "eligibility.html", "approval.html"],
      admin: [
        "index.html", "citizens.html", "applications.html", "officers.html",
        "schemes.html", "benefits.html", "eligibility.html", "approval.html", "audit.html"
      ]
    };

    const allowedPages = accessRules[role] || [];

    // If trying to open a page not allowed for this role → redirect
    if (!allowedPages.includes(currentPage)) {
      alert(`⛔ Access Denied! ${role.toUpperCase()}s cannot access this page.`);
      window.location.href = "index.html";
    }
  }
});

// Hide sidebar links based on role (for all pages)
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) return;
  
  const role = user.role;
  const sidebarLinks = document.querySelectorAll(".sidebar a");

  sidebarLinks.forEach(link => {
    const href = link.getAttribute("href");

    if (role === "citizen" && [ "approval.html", "eligibility.html", "audit.html"].includes(href)) {
      link.parentElement.style.display = "none";
    }

    if (role === "officer" && ["benefits.html", "schemes.html", "audit.html"].includes(href)) {
      link.parentElement.style.display = "none";
    }
  });
});

// =============================
// UNIVERSAL LOGOUT BUTTON (FOR ALL ROLES)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!currentUser) return; // not logged in → skip

  const sidebar = document.querySelector(".sidebar ul");
  if (!sidebar) return; // sidebar not available (e.g., on login/signup)

  // Prevent duplicate logout button
  if (document.getElementById("logoutBtn")) return;

  const li = document.createElement("li");
  li.innerHTML = `<a href="#" id="logoutBtn" style="color: white;">Logout</a>`;
  sidebar.appendChild(li);

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    alert("👋 You have been logged out!");
    window.location.href = "login.html";
  });
});

