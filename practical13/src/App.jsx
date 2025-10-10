import { useState } from 'react'
import './App.css'

function App() {
  const [incomeSource1, setIncomeSource1] = useState('');
  const [incomeSource2, setIncomeSource2] = useState('');
  const [calculationResult, setCalculationResult] = useState(null);
  
  // Current date for header
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  // Tax calculation function
  function calculateTax(income) {
    let tax = 0;
    let taxRate = 0;
    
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

  const handleCalculate = (e) => {
    e.preventDefault();
    
    // Parse input values to numbers
    const income1 = parseFloat(incomeSource1) || 0;
    const income2 = parseFloat(incomeSource2) || 0;
    
    // Calculate total income
    const totalIncome = income1 + income2;
    
    // Calculate tax on total income
    const { tax, taxRate } = calculateTax(totalIncome);
    
    // Calculate final net income
    const netIncome = totalIncome - tax;
    
    setCalculationResult({
      income1,
      income2,
      totalIncome,
      tax,
      taxRate,
      netIncome
    });
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <div className="navbar">
        <div className="navbar-left">
          <div className="navbar-brand">localhost:3000/calculate</div>
        </div>
        <div className="navbar-right">
          <div className="date-display">{currentDate}</div>
        </div>
      </div>
      
      <div className="calculator-container">
        <h1 className="main-title">Tax Form Income Calculator</h1>
        <p className="description">
          Enter your income from two sources to calculate total income, tax, and final net income
        </p>
        
        <hr className="divider" />
        
        <form onSubmit={handleCalculate} className="income-form">
          <div className="form-group">
            <label htmlFor="income1">Income Source 1 ($):</label>
            <input
              type="number"
              id="income1"
              value={incomeSource1}
              onChange={(e) => setIncomeSource1(e.target.value)}
              placeholder="0"
              className="income-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="income2">Income Source 2 ($):</label>
            <input
              type="number"
              id="income2"
              value={incomeSource2}
              onChange={(e) => setIncomeSource2(e.target.value)}
              placeholder="0"
              className="income-input"
            />
          </div>
          
          <button type="submit" className="calculate-button">
            Calculate Income & Tax
          </button>
        </form>
        
        {calculationResult && (
          <div className="results-container">
            <h2 className="results-title">Income & Tax Calculation</h2>
            
            <div className="results-details">
              <div className="result-item">
                <p>Income Source 1: ${calculationResult.income1.toFixed(2)}</p>
              </div>
              <div className="result-item">
                <p>Income Source 2: ${calculationResult.income2.toFixed(2)}</p>
              </div>
              
              <hr className="result-divider" />
              
              <div className="result-item total">
                <p>Total Gross Income: ${calculationResult.totalIncome.toFixed(2)}</p>
              </div>
              
              <div className="result-item tax">
                <p>Tax ({calculationResult.taxRate}%): -${calculationResult.tax.toFixed(2)}</p>
              </div>
              
              <hr className="result-divider" />
              
              <div className="result-item final">
                <p>Final Net Income: ${calculationResult.netIncome.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
