import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import './config/firebaseAdmin'; 
const app = express();
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SKELETON LAYER 1 LIVE ON ${PORT}`));
