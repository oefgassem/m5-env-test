const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());

app.get('/api/ping', (req, res) => {
    res.json({ message: 'Environment active: Backend is talking to Frontend on Apple Silicon!' });
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});