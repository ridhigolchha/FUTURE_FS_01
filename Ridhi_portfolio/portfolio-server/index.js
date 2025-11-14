const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5174;
app.use(cors());
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log('Server listening on port', PORT));
