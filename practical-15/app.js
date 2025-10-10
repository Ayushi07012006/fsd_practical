// Library Portal with Session Management
import express from 'express';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Set up EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Session configuration
app.use(session({
  secret: 'library-portal-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 } // Session expires after 1 hour (in milliseconds)
}));

// Routes
app.get('/', (req, res) => {
  // Redirect to profile if already logged in
  if (req.session.user) {
    return res.redirect('/profile');
  }
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  // If already logged in, redirect to profile
  if (req.session.user) {
    return res.redirect('/profile');
  }
  res.render('login');
});

app.post('/login', (req, res) => {
  const { name } = req.body;
  
  // Simple validation
  if (!name || name.trim() === '') {
    return res.render('login', { error: 'Please enter your name' });
  }
  
  // Create session with user data
  req.session.user = {
    name: name,
    loginTime: new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    })
  };
  
  res.redirect('/profile');
});

app.get('/profile', (req, res) => {
  // Check if user is logged in
  if (!req.session.user) {
    return res.redirect('/login');
  }
  
  res.render('profile', { user: req.session.user });
});

app.get('/logout', (req, res) => {
  // Destroy session
  req.session.destroy(err => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/login');
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Library Portal server running on http://localhost:${PORT}`);
});