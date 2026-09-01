const express = require('express');
const cors = require('cors');
const path = require('path');
const { PORT, MONGODB_URI } = require('./config/env');
const connectDatabase = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const contactRoutes = require('./routes/contactRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));

const frontend = path.join(__dirname, '..', 'frontend');
app.get(['/profile.html', '/Profile.Html', '/tutor.html', '/AI Tutor.html'], (_req, res) => res.redirect('/Dashboard.Html'));
app.get('/login.html', (_req, res) => res.sendFile(path.join(frontend, 'Login.Html')));
app.get('/register.html', (_req, res) => res.sendFile(path.join(frontend, 'Register.Html')));
app.get('/contact.html', (_req, res) => res.sendFile(path.join(frontend, 'Contact.Html')));
app.get(['/index.html', '/homepage.html', '/about.html', '/privacy.html', '/terms.html'], (_req, res) => res.sendFile(path.join(frontend, 'HomePage.Html')));
app.get(['/subjects.html', '/quiz.html'], (_req, res) => res.redirect('/AI%20Tutar.Html'));
app.use(express.static(frontend));
app.get('/', (_req, res) => res.sendFile(path.join(frontend, 'HomePage.Html')));
app.use(errorHandler);

if (!MONGODB_URI) throw new Error('Missing MONGODB_URI in .env.');
connectDatabase().then(() => app.listen(PORT, () => console.log(`Gyaan AI Tutor is running at http://localhost:${PORT}`)));
