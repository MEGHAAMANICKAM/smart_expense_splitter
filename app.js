let groupData = JSON.parse(localStorage.getItem("groups_v1")) || [];
let activeGroupId = null;

function makeGroup() {
    const nameEl = document.getElementById("grpName");
    const membersEl = document.getElementById("membersInput");

    let gName = nameEl.value.trim();
    let rawMembers = membersEl.value.split(",");

    if (!gName || rawMembers.length < 1) {
        alert("Enter valid details da 😅");
        return;
    }

    let cleanMembers = rawMembers
        .map(m => m.trim())
        .filter(m => m.length > 0);

    let newGroup = {
        id: Date.now(),  
        name: gName,
        members: cleanMembers,
        expenses: []
    };

    groupData.push(newGroup);
    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    nameEl.value = "";
    membersEl.value = "";

    renderGroups();
}

function renderGroups() {
    const box = document.getElementById("groupList");
    box.innerHTML = "";

    if (groupData.length === 0) {
        box.innerHTML = "<p style='text-align:center'>No groups yet 👀</p>";
        return;
    }

    groupData.forEach(g => {
        let div = document.createElement("div");
        div.className = "group-card";

        let colors = ["#4caf50", "#2196f3", "#ff9800", "#9c27b0"];
        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        div.style.borderLeft = `5px solid ${randomColor}`;

        div.innerHTML = `
            <h3>${g.name}</h3>
            <p>Members: ${g.members.join(", ")}</p>
            <button onclick="openGroup(${g.id})">Open</button>
        `;

        box.appendChild(div);
    });
}

function openGroup(id) {
    activeGroupId = id;

    let grp = groupData.find(g => g.id === id);

    document.getElementById("expenseSection").style.display = "block";
    document.getElementById("activeGroupTitle").innerText = grp.name;

    let select = document.getElementById("paidBy");
    select.innerHTML = "";

    grp.members.forEach(m => {
        let opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        select.appendChild(opt);
    });

    renderExpenses();
}

function addExpense() {
    let title = document.getElementById("expTitle").value.trim();
    let amount = parseFloat(document.getElementById("expAmount").value);
    let paidBy = document.getElementById("paidBy").value;

    if (!title || isNaN(amount) || amount <= 0) {
        alert("fill details properly 😅");
        return;
    }

    let grp = groupData.find(g => g.id === activeGroupId);

    let exp = {
        id: Date.now(),
        title: title,
        amount: amount,
        paidBy: paidBy
    };

    grp.expenses.push(exp);

    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    document.getElementById("expTitle").value = "";
    document.getElementById("expAmount").value = "";

    renderExpenses();
}


function renderExpenses() {
    let grp = groupData.find(g => g.id === activeGroupId);
    let box = document.getElementById("expenseList");

    box.innerHTML = "";

    if (!grp || grp.expenses.length === 0) {
        box.innerHTML = "<p>No expenses yet 👀</p>";
        return;
    }

    grp.expenses.forEach(e => {
        let div = document.createElement("div");

        div.innerHTML = `
            <p><b>${e.title}</b> - ₹${e.amount} (paid by ${e.paidBy})</p>
        `;

        box.appendChild(div);
    });

    calculateBalances();
}

function calculateBalances() {
    let grp = groupData.find(g => g.id === activeGroupId);
    let box = document.getElementById("balanceSection");

    box.innerHTML = "";

    if (!grp || grp.expenses.length === 0) {
        return;
    }

    let memberSpent = {};

    // initialize
    grp.members.forEach(m => {
        memberSpent[m] = 0;
    });

    // total spent by each
    grp.expenses.forEach(e => {
        memberSpent[e.paidBy] += e.amount;
    });

    // total expense
    let total = grp.expenses.reduce((sum, e) => sum + e.amount, 0);

    let equalShare = total / grp.members.length;

    let result = [];

    grp.members.forEach(m => {
        let diff = memberSpent[m] - equalShare;

        result.push({
            name: m,
            balance: diff
        });
    });

    // separate who owes & who gets
    let owes = result.filter(r => r.balance < 0);
    let gets = result.filter(r => r.balance > 0);
    if (owes.length === 0 && gets.length === 0) {
        box.innerHTML = "<p>All settled up 🎉</p>";
        return;
    }

    // simple matching
    owes.forEach(o => {
        gets.forEach(g => {
            if (o.balance === 0) return;

            let amt = Math.min(Math.abs(o.balance), g.balance);

            if (amt > 0) {
                let div = document.createElement("div");
                div.className = "balance-card";

                div.innerHTML = `
                    <span>${o.name}</span>
                    <span>→</span>
                    <span>${g.name}</span>
                    <strong>₹${amt.toFixed(0)}</strong>
                `;

                box.appendChild(div);

                o.balance += amt;
                g.balance -= amt;
            }
        });
    });
}

function settleUp() {
    let grp = groupData.find(g => g.id === activeGroupId);

    if (!grp) return;

    if (grp.expenses.length === 0) {
        alert("Nothing to settle 😅");
        return;
    }

    let confirmClear = confirm("Clear all expenses for this group?");

    if (!confirmClear) return;

    // clear expenses
    grp.expenses = [];

    // update storage
    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    // refresh UI
    renderExpenses();
}

renderGroups();