const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const loadData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return { assets: [], tickets: [], energyLogs: [] };
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
};

const saveData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/assets', (req, res) => {
    const data = loadData();
    res.json(data.assets);
});

app.post('/assets', (req, res) => {
    const data = loadData();
    const asset = { id: nanoid(), ...req.body };
    data.assets.push(asset);
    saveData(data);
    res.status(201).json(asset);
});

app.get('/tickets', (req, res) => {
    const data = loadData();
    res.json(data.tickets);
});

app.post('/tickets', (req, res) => {
    const data = loadData();
    const ticket = { id: nanoid(), ...req.body, status: 'open' };
    data.tickets.push(ticket);
    saveData(data);
    res.status(201).json(ticket);
});

app.post('/tickets/:id/close', (req, res) => {
    const data = loadData();
    const ticket = data.tickets.find((t) => t.id === req.params.id);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    ticket.status = 'closed';
    saveData(data);
    res.json(ticket);
});

app.get('/energy-logs', (req, res) => {
    const data = loadData();
    res.json(data.energyLogs);
});

app.post('/energy-logs', (req, res) => {
    const data = loadData();
    const log = { id: nanoid(), ...req.body };
    data.energyLogs.push(log);
    saveData(data);
    res.status(201).json(log);
});

app.get('/dashboard', (req, res) => {
    const data = loadData();
    res.json({
        assets: data.assets.length,
        openTickets: data.tickets.filter((t) => t.status === 'open').length,
        closedTickets: data.tickets.filter((t) => t.status === 'closed').length,
        energyLogs: data.energyLogs.length,
    });
});

app.listen(PORT, () => {
    console.log(`TransitPulse app running at http://localhost:${PORT}`);
});