
let tableBody = document.querySelector("#tableBody");

let addBtn = document.querySelector("#addBtn");
let modal = document.querySelector("#modal");
let closeBtn = document.querySelector("#closeBtn");

let desc = document.querySelector("#description");
let amount = document.querySelector("#amount");
let date = document.querySelector("#date");
let category = document.querySelector("#category");
let type = document.querySelector("#type");

let saveBtn = document.querySelector("#saveBtn");

let balanceEl = document.querySelector(".balance");
let incomeEl = document.querySelector(".income");
let expenseEl = document.querySelector(".expense");

let dashBtn = document.querySelector("#dashBtn");
let settingsBtn = document.querySelector("#settingsBtn");

let dashboard = document.querySelector("#dashboard");
let settings = document.querySelector("#settings");

let nameInput = document.querySelector("#nameInput");
let title = document.querySelector("#navbar h1");

let savedName = localStorage.getItem("name");

let currencySelect = document.querySelector("#currencySelect");

let darkToggle = document.querySelector("#darkModeToggle");

darkToggle.addEventListener("change", () => {
    console.log("toggle hua");
});

let currency = localStorage.getItem("currency") || "INR";
currencySelect.value = currency;

currencySelect.addEventListener("change", () => {
    localStorage.setItem("currency", currencySelect.value);
    render(); 
});

if (savedName) {
    nameInput.value = savedName;
    title.innerText = "FinTrack - " + savedName;
}

nameInput.addEventListener("input", () => {
    let name = nameInput.value;

    title.innerText = "FinTrack - " + name;

    localStorage.setItem("name", name);
});

dashBtn.addEventListener("click", () => {
    dashboard.style.display = "block";
    settings.style.display = "none";
    
});
settingsBtn.addEventListener("click", () => {
    dashboard.style.display = "none";
    settings.style.display = "block";
});


let transactions = [
    {
        type: "income",
        description: "Pocket Money",
        amount: 500,
        date: "2026-06-28",
        category: "General"
    },
    {
        type: "expense",
        description: "Food",
        amount: 250,
        date: "2026-06-27",
        category: "Food"
    }
];


addBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

function render() {
    tableBody.innerHTML = "";

    let income = 0;
    let expense = 0;

    let currency = localStorage.getItem("currency") || "INR";

             let symbol = currency === "INR" ? "₹" :
             currency === "USD" ? "$" : "€";

    transactions.forEach((t, index) => {

        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }


        
        let row = `
        <tr>
            <td>${t.date}</td>
            <td>${t.description}</td>
            <td>${t.category}</td>
            <td>${t.amount}</td>
            <td><button onclick="deleteTx(${index})">Delete</button></td>
        </tr>
        `;

        tableBody.innerHTML += row;
    });

   
    let balance = income - expense;

    balanceEl.innerText = "Balance: " + balance;
    incomeEl.innerText = "Income: " + income;
    expenseEl.innerText = "Expense: " + expense;

let data = {
    labels: ["Income", "Expense"],
    datasets: [{
        label: "Finance",
        data: [income, expense]
    }]
};


let ctx = document.getElementById("chart").getContext("2d");


if (window.myChart) {
    window.myChart.destroy();
}


window.myChart = new Chart(ctx, {
    type: "pie",
    data: data
});
}

saveBtn.addEventListener("click", () => {

    let descValue = desc.value;
    let amountValue = amount.value;
    let dateValue = date.value;
    let categoryValue = category.value;
    let typeValue = type.value;

    if (!descValue || !amountValue || !dateValue) {
        alert("Fill all fields");
        return;
    }

    let transaction = {
        type: typeValue,
        description: descValue,
        amount: Number(amountValue),
        date: dateValue,
        category: categoryValue
    };

    transactions.push(transaction);

    render();

    modal.style.display = "none";

    desc.value = "";
    amount.value = "";
    date.value = "";
});

function deleteTx(index) {
    transactions.splice(index, 1);
    render();
}

render();

function applyDarkMode(isDark) {
    if (isDark) {
        document.body.style.background = "#111";
        document.body.style.color = "white";
    } else {
        document.body.style.background = "#f5f7fb";
        document.body.style.color = "black";
    }
}

let isDark = localStorage.getItem("darkMode") === "true";

darkToggle.checked = isDark;
applyDarkMode(isDark);