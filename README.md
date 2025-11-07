DBMS Project – GSFWS Portal

## Overview

This project is a **Government Scholarship and Financial Welfare System (GSFWS) Portal**. It is designed to manage citizens, applications, officers, scholarships, benefits, eligibility checks, approvals, and audit logs.  

## Features

### Citizens Module
- **Add Citizen:** Add a new citizen with all required details   
- **Applications:** View and manage scholarship applications.  
- **Scholarship Schemes:** Manage scholarship schemes.  
- **Benefits:** View student benefits.  
- **Officers:** Manage officer details.  
- **Eligibility Checks:** Check scholarship eligibility based on income and marks.  
- **Scholarship Approval:** Approve or reject applications.  
- **Audit Logs:** Track all actions performed in the portal.

---

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript  
- **Backend:** Node.js, Express.js  
- **Database:** MySQL  
- **Tools:** Fetch API, CORS, Node modules (`mysql2`, `express`)  

---

## Project Structure

dbms project/
│
├── css/
│ ├── auth.css
│ └── style.css
│
├── js/
│ ├── applications.js
│ ├── approval.js
│ ├── audit.js
│ ├── benefits.js
│ ├── citizens.js
│ ├── eligibility.js
│ ├── main.js
│ ├── officers.js
│ └── schemes.js
│
├── node_modules/
│
├── applications.html
├── approval.html
├── audit.html
├── benefits.html
├── citizens.html
├── eligibility.html
├── index.html
├── login.html
├── officers.html
├── package-lock.json
├── package.json
├── schemes.html
├── server.js
└── signup.html


## Installation & Setup

1. Clone the repository:

bash
git clone <repository-url>
Install backend dependencies:

bash
Copy code
cd dbms project
npm install
Configure the MySQL database:

Create database gsfws and tables: citizen, citizen_contact, application, officer, officer_contact, scholarship_scheme, benefit, eligibility_check, scholarship_approval, audit_log.

Update credentials in server.js:

js
Copy code
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '<your-password>',
    database: 'gsfws'
});
Start the backend server:

bash
Copy code
node server.js
Open HTML pages in a browser to use the portal.

