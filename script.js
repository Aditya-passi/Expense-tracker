// This JS is AI Generated
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("table-body");
const totalDisplay = document.getElementById("total");

// Load saved expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// --- FUNCTIONS ---

// Save to localStorage
function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Calculate and display total
function updateTotal() {
    let total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
    totalDisplay.textContent = total;
}

// Render the expense list
function renderExpenses() {
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = ""; // clear old rows

    expenses.forEach((item, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.title}</td>
            <td>₹${item.amount}</td>
            <td>${item.date}</td>
            <td>
                <button class="delete-btn" data-index="${index}">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    updateTotal();
}


// Add expense
addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = amountInput.value.trim();
    const date = dateInput.value;

    if (!title || !amount || !date) {
        alert("Please fill all fields!");
        return;
    }

    const newExpense = { title, amount, date };
    expenses.push(newExpense);

    saveData();
    renderExpenses();

    // Clear fields
    titleInput.value = "";
    amountInput.value = "";
    dateInput.value = "";
});

// Delete expense using event delegation
list.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const index = e.target.getAttribute("data-index");
        expenses.splice(index, 1);

        saveData();
        renderExpenses();
    }
});

// Initial render on page load
renderExpenses();
