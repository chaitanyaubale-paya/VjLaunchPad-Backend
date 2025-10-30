const { poolPromise } = require('../config/VjLaunchPad'); 
const sql = require('mssql');

const submitForm = async (req, res) => {
  const { full_name, email, phone_number, message, buid } = req.body;

  if (!full_name || full_name.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Full name is required.' });
  }

  if (!email || email.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Email is required.' });
  }

  if (!buid) {
    return res.status(400).json({ success: false, message: 'BUID is required.' });
  }

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email format.' });
  }

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  const pool = await poolPromise;
  try {
    const result = await pool.request()
      .input('full_name', sql.VarChar, full_name)
      .input('email', sql.VarChar, email)
      .input('phone_number', sql.VarChar, phone_number)
      .input('message', sql.VarChar, message)
      .input('buid', sql.VarChar, buid)
      .query(`
        INSERT INTO ContactForms (full_name, email, phone_number, message, created_at, buid)
        VALUES (@full_name, @email, @phone_number, @message, GETDATE(), @buid);
      `);

    if (result.rowsAffected[0] === 0) {
      return res.status(500).json({ success: false, message: 'There was an error submitting your form.' });
    }

    // Return success response
    res.status(200).json({ success: true, message: 'Form submitted successfully.' });
  } catch (err) {
    console.error('Error saving form data: ', err.message);
    res.status(500).json({ success: false, message: 'There was an error submitting your form.', error: err.message });
  }
};

module.exports = { submitForm };
