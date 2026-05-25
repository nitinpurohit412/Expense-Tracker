// Select elements
let expenseName = document.getElementById("expenseName");

let expenseAmount = document.getElementById("expenseAmount");

let addBtn = document.getElementById("addBtn");

let total = document.getElementById("total");

let expenseList = document.getElementById("expenseList");


// Variables
let totalAmount = 0;

let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];


// Function to add expense on UI
function addExpenseToUI(name, amount){

    let expenseItem = document.createElement("div");

    expenseItem.classList.add("expense-item");

    expenseItem.innerHTML = `
        <span>${name} - ₹${amount}</span>

        <button class="delete-btn">Delete</button>
    `;

    let deleteBtn = expenseItem.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function(){

        totalAmount -= Number(amount);

        total.textContent = totalAmount;

        expenseItem.remove();

        expenses = expenses.filter(function(expense){

            return !(
                expense.name === name &&
                expense.amount == amount
            );

        });

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

    });

    expenseList.appendChild(expenseItem);

}


// Load saved expenses
expenses.forEach(function(expense){

    totalAmount += Number(expense.amount);

    total.textContent = totalAmount;

    addExpenseToUI(expense.name, expense.amount);

});


// Add expense
addBtn.addEventListener("click", function(){

    let name = expenseName.value;

    let amount = expenseAmount.value;

    // Prevent empty inputs
    if(name === "" || amount === ""){
        return;
    }

    // Update total
    totalAmount += Number(amount);

    total.textContent = totalAmount;

    // Add to UI
    addExpenseToUI(name, amount);

    // Store in array
    expenses.push({
        name: name,
        amount: amount
    });

    // Save to localStorage
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    // Clear inputs
    expenseName.value = "";

    expenseAmount.value = "";

});