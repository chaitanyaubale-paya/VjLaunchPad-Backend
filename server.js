const express = require('express');
const bodyParser = require('body-parser');  
const cors = require('cors');
const dotenv = require('dotenv');
const { submitForm } = require('./controllers/prospectForm'); 

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json()); 

// Define route
app.post('/api/form', submitForm);  

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
