// Load or initialize data
let expensesData = JSON.parse(localStorage.getItem('expensesData')) || {};

// DOM elements
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');
const monthFilter = document.getElementById('month-filter');

// Set default month to current month
const today = new Date();
monthFilter.value = today.toISOString().slice(0,7);

addBtn.addEventListener('click', () => {
    const name = document.getElementById('expense-name').value.trim();
    const amount = parseFloat(document.getElementById('expense-amount').value);
    const selectedMonth = monthFilter.value;

    if(!name || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense name and amount in ₹");
        return;
    }

    const expense = {
        name,
        amount,
        date: new Date().toLocaleDateString()
    };

    if(!expensesData[selectedMonth]) expensesData[selectedMonth] = [];
    expensesData[selectedMonth].push(expense);

    localStorage.setItem('expensesData', JSON.stringify(expensesData));
    updateUI();

    document.getElementById('expense-name').value = "";
    document.getElementById('expense-amount').value = "";
});

monthFilter.addEventListener('change', updateUI);

function updateUI() {
    const selectedMonth = monthFilter.value;
    const monthExpenses = expensesData[selectedMonth] || [];

    expenseList.innerHTML = "";
    let total = 0;

    monthExpenses.forEach((expense, index) => {
        total += expense.amount;

        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${expense.name}</strong> - ₹${expense.amount.toFixed(2)}
                <span>(${expense.date})</span>
            </div>
            <button onclick="deleteExpense(${index})">Delete</button>
        `;
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = total.toFixed(2);
}

function deleteExpense(index) {
    const selectedMonth = monthFilter.value;
    expensesData[selectedMonth].splice(index, 1);

    if(expensesData[selectedMonth].length === 0) {
        delete expensesData[selectedMonth];
    }

    localStorage.setItem('expensesData', JSON.stringify(expensesData));
    updateUI();
}

clearBtn.addEventListener('click', () => {
    if(confirm("Are you sure you want to clear all expenses?")) {
        expensesData = {};
        localStorage.removeItem('expensesData');
        updateUI();
    }
});

// Initial load
updateUI();
