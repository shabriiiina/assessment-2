javascript
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const div = document.createElement("div");
        div.classList.add("list-item");

        div.innerHTML = `
            <div>
                <strong>${expense.title}</strong><br>
                Rp ${expense.amount}
            </div>

            <button onclick="deleteExpense(${index})">
                Hapus
            </button>
        `;

        expenseList.appendChild(div);
    });

    totalDisplay.textContent = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
}

expenseForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = parseInt(document.getElementById("amount").value);

    expenses.push({
        title,
        amount
    });

    saveExpenses();
    renderExpenses();

    expenseForm.reset();
});

renderExpenses();