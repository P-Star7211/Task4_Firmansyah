// Mengambil data dari localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Mengambil elemen HTML
const form = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");
const alertBox = document.getElementById("alertBox");


// Function render data ke layar
function renderExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach(function(item){

        total += item.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${item.name}</span>
            <span class="amount">
                Rp ${item.amount.toLocaleString("id-ID")}
            </span>
        `;

        expenseList.appendChild(li);

    });

    totalExpense.textContent =
        "Rp " + total.toLocaleString("id-ID");
}


// Event submit form
form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = expenseAmount.value.trim();

    // VALIDASI IF ELSE
    if(name === "" || amount === ""){

        alertBox.style.display = "block";

    }else{

        alertBox.style.display = "none";

        // Object baru
        const newExpense = {
            name: name,
            amount: Number(amount)
        };

        // Simpan ke array
        expenses.push(newExpense);

        // Simpan ke localStorage
        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

        // Render ulang
        renderExpenses();

        // Kosongkan form
        expenseName.value = "";
        expenseAmount.value = "";

    }

});


// Render pertama kali saat halaman dibuka
renderExpenses();