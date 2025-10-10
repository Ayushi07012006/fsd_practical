// Set EJS as template engine
const express = require('express');
const app = express();
const path = require('path');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Tax calculation function
function calculateTax(income) {
  let tax = 0;
  let taxRate = 0;
  
  // Progressive tax brackets (simplified example)
  if (income <= 10000) {
    tax = 0;
    taxRate = 0;
  } else if (income <= 40000) {
    tax = (income - 10000) * 0.10;
    taxRate = 10;
  } else if (income <= 80000) {
    tax = 3000 + (income - 40000) * 0.22;
    taxRate = 22;
  } else if (income <= 160000) {
    tax = 11800 + (income - 80000) * 0.24;
    taxRate = 24;
  } else {
    tax = 30800 + (income - 160000) * 0.32;
    taxRate = 32;
  }
  
  return { tax, taxRate };
}

// Routes
app.get('/', (req, res) => {
  res.redirect('/calculate');
});

app.get('/calculate', (req, res) => {
  res.render('calculator', { result: null });
});

app.post('/calculate', (req, res) => {
  // Parse input values to numbers
  const income1 = parseFloat(req.body.income1) || 0;
  const income2 = parseFloat(req.body.income2) || 0;
  
  // Calculate total income
  const totalIncome = income1 + income2;
  
  // Calculate tax on total income
  const { tax, taxRate } = calculateTax(totalIncome);
  
  // Calculate final net income
  const netIncome = totalIncome - tax;
  
  // Render result
  res.render('calculator', {
    result: {
      income1,
      income2,
      totalIncome,
      tax,
      taxRate,
      netIncome
    }
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});