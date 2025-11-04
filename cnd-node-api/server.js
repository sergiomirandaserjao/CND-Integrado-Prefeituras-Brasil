const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const cndRoutes = require('./routes/cndRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Static PDFs (for direct serving if needed)
app.use('/pdfs', express.static(path.join(__dirname, 'pdfs')));

app.use('/api', cndRoutes);

app.listen(PORT, () => {
  console.log(`✅ CND Node API running on http://localhost:${PORT}`);
});
