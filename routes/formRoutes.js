const express = require('express');
const router = express.Router();
const { submitForm } = require('../controllers/prospectForm');

router.post('/submit', submitForm);

module.exports = router;
