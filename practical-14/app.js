// Job Portal with Resume Upload Functionality
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // Create unique filename with timestamp and random number
    const timestamp = Date.now();
    const randomNum = Math.round(Math.random() * 1E9);
    cb(null, `resume-${timestamp}-${randomNum}.pdf`);
  }
});

// Configure multer upload settings and file validation
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB limit
  },
  fileFilter: function (req, file, cb) {
    // Check file type
    if (file.mimetype !== 'application/pdf') {
      req.fileValidationError = 'Only PDF files are allowed';
      return cb(null, false);
    }
    cb(null, true);
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { 
    error: null,
    success: null
  });
});

app.get('/resumes', (req, res) => {
  // Read uploaded files from uploads directory
  fs.readdir(uploadsDir, (err, files) => {
    if (err) {
      return res.render('resumes', { files: [], error: 'Error reading files' });
    }

    // Get file details
    const fileDetails = files.map(file => {
      const stats = fs.statSync(path.join(uploadsDir, file));
      return {
        name: file,
        // Format date exactly like in the screenshot: MM/DD/YYYY, h:mm:ss AM/PM
        uploaded: new Date(stats.mtime).toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        })
      };
    });

    // Sort by uploaded date (newest first)
    fileDetails.sort((a, b) => {
      // Extract timestamp from filename
      const getTimestamp = (filename) => {
        const match = filename.match(/resume-(\d+)-/);
        return match ? parseInt(match[1]) : 0;
      };
      
      return getTimestamp(b.name) - getTimestamp(a.name);
    });

    res.render('resumes', { files: fileDetails });
  });
});

app.post('/upload', upload.single('resume'), (req, res) => {
  // Check for file validation error
  if (req.fileValidationError) {
    return res.render('index', { 
      error: req.fileValidationError,
      success: null
    });
  }

  // Check if file was uploaded
  if (!req.file) {
    return res.render('index', { 
      error: 'Please select a file to upload',
      success: null
    });
  }

  // Success
  res.render('index', { 
    error: null,
    success: 'Resume uploaded successfully!'
  });
});

app.get('/refresh', (req, res) => {
  res.redirect('/resumes');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Job Portal server running on http://localhost:${PORT}`);
});