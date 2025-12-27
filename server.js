// server.js
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/capture', (req, res) => {
    const { lat, lon, agent } = req.body;
    console.log('Received data:', req.body);
    const logEntry = `[${new Date().toISOString()}] Lat: ${lat}, Lon: ${lon}, OS: ${agent}\n`;
    
    fs.appendFileSync('visitors.log', logEntry);
    console.log('Location Captured:', lat, lon);
    
    res.status(200).send({ status: 'ok' });
});

app.listen(PORT, () => console.log(`Listener running on port ${PORT}`));