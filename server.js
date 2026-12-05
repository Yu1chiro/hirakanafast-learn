import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static(join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'index.html'));
});
app.get('/profile', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'profile.html'));
});
app.get('/game', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'game.html'));
});
app.get('/study', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'study.html'));
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});