let transactions = [];

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const list = document.getElementById("transactionList");

const ctx = document.getElementById('expenseChart');

let chart = new Chart(ctx, {
type: 'pie',
data: {
labels: ["Food","Travel","Shopping","Bills","Other"],
datasets: [{
data: [0,0,0,0,0],
backgroundColor:[
"#ff6384",
"#36a2eb",
"#ffce56",
"#4bc0c0",
"#9966ff"
]
}]
}
});

function addTransaction(){

const desc = document.getElementById("desc").value;
const amount = Number(document.getElementById("amount").value);
const category = document.getElementById("category").value;

if(desc === "" || amount === 0){
alert("Please enter details");
return;
}

const transaction = {
id: Date.now(),
desc,
amount,
category
};

transactions.push(transaction);

updateUI();

document.getElementById("desc").value="";
document.getElementById("amount").value="";
}

function updateUI(){

list.innerHTML="";

let totalIncome = 0;
let totalExpense = 0;

let categories = {
Food:0,
Travel:0,
Shopping:0,
Bills:0,
Other:0
};

transactions.forEach(t => {

const li = document.createElement("li");

li.innerHTML = `
<span>${t.desc}</span>
<span>$${t.amount}</span>
<button class="delete-btn" onclick="deleteTransaction(${t.id})">X</button>
`;

list.appendChild(li);

if(t.category === "Income"){
totalIncome += t.amount;
}
else{
totalExpense += t.amount;
categories[t.category]+=t.amount;
}

});

balance.innerText = "$" + (totalIncome - totalExpense);
income.innerText = "$" + totalIncome;
expense.innerText = "$" + totalExpense;

chart.data.datasets[0].data = [
categories.Food,
categories.Travel,
categories.Shopping,
categories.Bills,
categories.Other
];

chart.update();
}

function deleteTransaction(id){

transactions = transactions.filter(t => t.id !== id);

updateUI();

}