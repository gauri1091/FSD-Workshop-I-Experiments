
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = 3000;

// Find project directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to read and send HTML files
async function sendPage(fileName, res) {
    try {
        const filePath = path.join(__dirname, 'public', fileName);
        const content = await fs.readFile(filePath, 'utf8');

        res.type('html').send(content);

    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
}

// Home route
app.get('/', (req, res) => {
    sendPage('index.html', res);
});

// About route
app.get('/about', (req, res) => {
    sendPage('about.html', res);
});

// Contact route
app.get('/contact', (req, res) => {
    sendPage('contact.html', res);
});

// Unknown route
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});