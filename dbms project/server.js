const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON body

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // your MySQL username
    password: 'userroot*1',  // your MySQL password
    database: 'gsfws'
});

db.connect(err => {
    if(err) {
        console.log('DB connection error:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// ================== Endpoints ================== //

// 1. Applications
app.get('/applications', (req, res) => {
    db.query('SELECT * FROM application', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});
// ================== CITIZENS CRUD ==================

// ================== CITIZENS CRUD ==================

// 🟢 READ citizens (with contact number)
// 🟢 READ citizens (with contact number)
// Correct GET /citizens route
app.get('/citizens', (req, res) => {
  const query = `
    SELECT 
      c.citizen_id,
      c.first_name,
      c.last_name,
      c.dob,
      c.gender,
      c.email,
      c.class AS class_name,
      c.clg_name,
      c.street,
      c.city,
      c.state,
      c.pincode,
      cc.contact_no
    FROM citizen c
    LEFT JOIN citizen_contact cc 
    ON c.citizen_id = cc.citizen_id;
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results); // ✅ send the full array
  });
});



// 🟢 CREATE citizen (insert into both tables)
app.post('/citizens', (req, res) => {
  const { citizen_id, first_name, last_name, dob, gender, email,
          class_name, clg_name, street, city, state, pincode, contact_no } = req.body;

  // Check for duplicate ID
  db.query('SELECT * FROM citizen WHERE citizen_id=?', [citizen_id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length > 0) return res.status(400).json({ error: 'Citizen ID already exists' });

    const insertCitizen = `
      INSERT INTO citizen
      (citizen_id, first_name, last_name, dob, gender, email, class, clg_name, street, city, state, pincode)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(insertCitizen, [citizen_id, first_name, last_name, dob, gender, email, class_name, clg_name, street, city, state, pincode], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });

      const insertContact = `INSERT INTO citizen_contact (citizen_id, contact_no) VALUES (?, ?)`;
      db.query(insertContact, [citizen_id, contact_no], (err3) => {
        if (err3) return res.status(500).json({ error: err3.message });

        const fetchQuery = `
          SELECT c.*, cc.contact_no
          FROM citizen c
          LEFT JOIN citizen_contact cc ON c.citizen_id = cc.citizen_id
          WHERE c.citizen_id = ?
        `;
        db.query(fetchQuery, [citizen_id], (fetchErr, result) => {
          if (fetchErr) return res.status(500).json({ error: fetchErr.message });
          res.json(result[0]); // ✅ return full newly added citizen
        });
      });
    });
  });
});



// 🟡 UPDATE citizen
app.put('/citizens/:id', (req, res) => {
  const id = req.params.id;
  const { first_name, last_name, dob, gender, email,
          class_name, clg_name, street, city, state, pincode, contact_no } = req.body;

  const updateCitizen = `
    UPDATE citizen SET
      first_name=?, last_name=?, dob=?, gender=?, email=?,
      class=?, clg_name=?, street=?, city=?, state=?, pincode=?
    WHERE citizen_id=?
  `;

  db.query(updateCitizen, [first_name, last_name, dob, gender, email, class_name, clg_name, street, city, state, pincode, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    const updateContact = `UPDATE citizen_contact SET contact_no=? WHERE citizen_id=?`;
    db.query(updateContact, [contact_no, id], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      // Return updated citizen
      const fetchQuery = `
        SELECT c.*, cc.contact_no
        FROM citizen c
        LEFT JOIN citizen_contact cc ON c.citizen_id = cc.citizen_id
        WHERE c.citizen_id = ?
      `;
      db.query(fetchQuery, [id], (fetchErr, result) => {
        if (fetchErr) return res.status(500).json({ error: fetchErr.message });
        res.json(result[0]);
      });
    });
  });
});


// 🔴 DELETE citizen
app.delete('/citizens/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM citizen_contact WHERE citizen_id=?', [id], (err1) => {
    if (err1) return res.status(500).json({ error: err1.message });
    db.query('DELETE FROM citizen WHERE citizen_id=?', [id], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ message: 'Citizen deleted', citizen_id: id });
    });
  });
});



// 2. Citizens (with contact number)







// 3. Benefits
app.get('/benefits', (req, res) => {
    db.query('SELECT * FROM benefit', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// 4. Officers (with contact number)
app.get('/officers', (req, res) => {
    const query = `
        SELECT o.*, oc.contact_no
        FROM officer o
        LEFT JOIN officer_contact oc 
        ON o.officer_id = oc.officer_id;
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});



// 5. Scholarship Schemes
app.get('/schemes', (req, res) => {
    db.query('SELECT * FROM scholarship_scheme', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// 6. Eligibility Checks
app.get('/eligibility', (req, res) => {
    db.query('SELECT * FROM eligibility_check', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// 7. Scholarship Approvals
app.get('/approvals', (req, res) => {
    db.query('SELECT * FROM scholarship_approval', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// 8. Audit Logs
app.get('/audit', (req, res) => {
    db.query('SELECT * FROM audit_log', (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

// Example: Add a new citizen


// --------------------
// CHECK ELIGIBILITY FUNCTION CALL
// --------------------
// ================== Eligibility Function (check_eligibility) ==================
app.get('/check_eligibility', (req, res) => {
    const { income, marks } = req.query;

    if (!income || !marks) {
        return res.status(400).json({ error: 'Income and marks are required' });
    }

    const query = 'SELECT check_eligibility(?, ?) AS eligibility';
    db.query(query, [income, marks], (err, results) => {
        if (err) {
            console.error('Error executing eligibility function:', err);
            return res.status(500).json({ error: 'Error executing eligibility function' });
        }
        res.json({ result: results[0].eligibility });
    });
});


// API endpoint for remaining scheme duration
app.get('/get-remaining-duration/:schemeId', (req, res) => {
  const schemeId = req.params.schemeId;
  console.log('Received schemeId:', schemeId); // <-- check if this appears

  const query = 'SELECT get_remaining_scheme_duration(?) AS remaining_days';
  db.query(query, [schemeId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Query result:', results); // <-- check output

    if (results.length > 0 && results[0].remaining_days !== null) {
      res.json({ remaining_days: results[0].remaining_days });
    } else {
      res.status(404).json({ error: 'Scheme not found' });
    }
  });
});









// ================== Start Server ================== //

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
