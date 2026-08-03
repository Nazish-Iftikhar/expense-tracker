const expenseForm = document.getElementById("expenseForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const clearBtn = document.getElementById("clearBtn");


// Get transactions from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// Add Transaction
expenseForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const transaction = {
        id: Date.now(),

        description: description.value,

        amount: parseFloat(amount.value),

        type: type.value,

        category: category.value,

        date: date.value
    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateSummary();

    expenseForm.reset();

});


// Save transactions
function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML = `
            <div class="empty">
                <p>No transactions yet</p>
            </div>
        `;

        return;
    }


    // Latest transaction first
    const sortedTransactions = [...transactions].reverse();


    sortedTransactions.forEach(function (transaction) {

        const transactionElement = document.createElement("div");

        transactionElement.classList.add("transaction");


        const sign = transaction.type === "income"
            ? "+"
            : "-";


        transactionElement.innerHTML = `

            <div class="transaction-info">

                <h3>${transaction.description}</h3>

                <p>
                    ${transaction.category}
                    •
                    ${transaction.date}
                </p>

            </div>


            <div class="transaction-right">

                <span class="amount ${transaction.type}">
                    ${sign}$${transaction.amount.toFixed(2)}
                </span>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})"
                >
                    Delete
                </button>

            </div>

        `;


        transactionList.appendChild(transactionElement);

    });

}


// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function (transaction) {

        return transaction.id !== id;

    });


    saveTransactions();

    displayTransactions();

    updateSummary();

}


// Update Summary
function updateSummary() {

    let totalIncome = 0;

    let totalExpense = 0;


    transactions.forEach(function (transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });


    const totalBalance = totalIncome - totalExpense;


    income.textContent =
        "$" + totalIncome.toFixed(2);

    expense.textContent =
        "$" + totalExpense.toFixed(2);

    balance.textContent =
        "$" + totalBalance.toFixed(2);

}


// Clear All Transactions
clearBtn.addEventListener("click", function () {

    if (transactions.length === 0) {
        return;
    }


    const confirmDelete = confirm(
        "Are you sure you want to delete all transactions?"
    );


    if (confirmDelete) {

        transactions = [];

        saveTransactions();

        displayTransactions();

        updateSummary();

    }

});


// Set today's date automatically
const today = new Date().toISOString().split("T")[0];

date.value = today;


// Load data when page opens
displayTransactions();

updateSummary();