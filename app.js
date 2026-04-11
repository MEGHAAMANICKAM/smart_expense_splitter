let groupData = JSON.parse(localStorage.getItem("groups_v1")) || [];
let activeGroupId = null;

function makeGroup() {
    const nameEl = document.getElementById("grpName");
    const membersEl = document.getElementById("membersInput");

    let gName = nameEl.value.trim();
    let rawMembers = membersEl.value.split(",");

    if (!gName || rawMembers.length < 1) {
        alert("Enter valid details");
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
        box.innerHbox.innerHTML = "<p style='text-align:center'>No groups yet <i data-lucide='users'></i></p>";TML = "<p style='text-align:center'>No groups yet 👀</p>";
        return;
    }

    groupData.forEach(g => {
        let div = document.createElement("div");
        div.className = "group-card";

        if (g.id === activeGroupId) {
        div.classList.add("active-group");
        }

        let colors = ["#4caf50", "#2196f3", "#ff9800", "#9c27b0"];
        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        div.style.borderLeft = `5px solid ${randomColor}`;

        div.innerHTML = `
        <h3>${g.name}</h3>
        <p>Members: ${g.members.join(", ")}</p>

        <div class="group-actions">
            <button class="open-btn" onclick="openGroup(${g.id})">Open</button>
            <button class="edit-btn" onclick="editGroup(${g.id})">Edit</button>
            <button class="delete-btn" onclick="deleteGroup(${g.id})">Delete</button>
        </div>
    `;

        box.appendChild(div);
    });
    lucide.createIcons();
    
}

function openGroup(id) {
    activeGroupId = id;
    document.getElementById("layout").classList.remove("center-start");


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
        document.getElementById("expenseSection").scrollIntoView({
        behavior: "smooth"
        });
    });

    renderExpenses();
}

function addExpense() {
    let title = document.getElementById("expTitle").value.trim();
    let amount = parseFloat(document.getElementById("expAmount").value);
    let paidBy = document.getElementById("paidBy").value;

    if (!title || isNaN(amount) || amount <= 0) {
        alert("Fill details properly");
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
    document.getElementById("expTitle").focus();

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

    div.className = "expense-item";

    div.innerHTML = `
    <div class="exp-left">
        <strong>${e.title}</strong>
        <small>${autoCategory(e.title)}</small>
        <small>₹${e.amount} • ${e.paidBy}</small>
    </div>

    <div class="exp-actions">
        <button title="Edit" onclick="editExpense(${e.id})"><i data-lucide="edit" class="edit-icon"></i></button>
        <button title="Delete" onclick="deleteExpense(${e.id})"><i data-lucide="trash-2" class="delete-icon"></i></button>
    </div>
    `;

    box.appendChild(div);
});

    let total = grp.expenses.reduce((sum, e) => sum + e.amount, 0);

    let totalDiv = document.createElement("div");
    totalDiv.innerHTML = `<b>Total Spent: ₹${total}</b>`;
    totalDiv.style.marginTop = "10px";

    box.appendChild(totalDiv);

    calculateBalances();
    lucide.createIcons();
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

function deleteGroup(id) {
    let confirmDelete = confirm("Delete this group?");

    if (!confirmDelete) return;

    groupData = groupData.filter(g => g.id !== id);

    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    document.getElementById("expenseSection").style.display = "none";

    renderGroups();
}

function editGroup(id) {
    let grp = groupData.find(g => g.id === id);

    let newMembers = prompt(
        "Edit members (comma separated):",
        grp.members.join(", ")
    );

    if (!newMembers) return;

    let updated = newMembers
        .split(",")
        .map(m => m.trim())
        .filter(m => m.length > 0);

    if (updated.length < 1) {
        alert("Need at least one member");
        return;
    }

    grp.members = updated;

    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    renderGroups();
}

function editExpense(expId) {
    let grp = groupData.find(g => g.id === activeGroupId);
    let exp = grp.expenses.find(e => e.id === expId);

    // edit title
    let newTitle = prompt("Edit expense name:", exp.title);
    if (!newTitle) return;

    // edit amount
    let newAmount = prompt("Edit amount:", exp.amount);
    if (!newAmount) return;

    let val = parseFloat(newAmount);

    if (isNaN(val) || val <= 0) {
        alert("Invalid amount");
        return;
    }

    // edit paidBy
    let newPaidBy = prompt(
        "Who paid? (" + grp.members.join(", ") + ")",
        exp.paidBy
    );

    if (!newPaidBy || !grp.members.includes(newPaidBy.trim())) {
        alert("Enter valid member name");
        return;
    }

    // update values
    exp.title = newTitle.trim();
    exp.amount = val;
    exp.paidBy = newPaidBy.trim();

    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    renderExpenses();
}

function deleteExpense(expId) {
    let grp = groupData.find(g => g.id === activeGroupId);

    grp.expenses = grp.expenses.filter(e => e.id !== expId);

    localStorage.setItem("groups_v1", JSON.stringify(groupData));

    renderExpenses();
}

function autoCategory(title) {
    let t = title.toLowerCase();

    // 🍕 Food
    if (
        t.includes("pizza") ||
        t.includes("food") ||
        t.includes("dinner") ||
        t.includes("lunch") ||
        t.includes("breakfast") ||
        t.includes("burger") ||
        t.includes("snack") ||
        t.includes("coffee") ||
        t.includes("tea") ||
        t.includes("restaurant") ||
        t.includes("hotel food")
    ) return "<i data-lucide='utensils'></i> Food";

    // 🚗 Travel
    if (
        t.includes("uber") ||
        t.includes("ola") ||
        t.includes("bus") ||
        t.includes("taxi") ||
        t.includes("train") ||
        t.includes("flight") ||
        t.includes("petrol") ||
        t.includes("fuel") ||
        t.includes("auto") ||
        t.includes("metro")
    ) return "<i data-lucide='car'></i> Travel";

    // 🏠 Home / Utilities
    if (
        t.includes("rent") ||
        t.includes("room") ||
        t.includes("fan") ||
        t.includes("electricity") ||
        t.includes("water") ||
        t.includes("maintenance") ||
        t.includes("wifi") ||
        t.includes("internet") ||
        t.includes("gas")
    ) return "<i data-lucide='home'></i> Home";

    // 🎬 Entertainment
    if (
        t.includes("movie") ||
        t.includes("netflix") ||
        t.includes("game") ||
        t.includes("party") ||
        t.includes("concert") ||
        t.includes("spotify")
    ) return "<i data-lucide='film'></i> Fun";

    // 🛍️ Shopping
    if (
        t.includes("shopping") ||
        t.includes("clothes") ||
        t.includes("dress") ||
        t.includes("amazon") ||
        t.includes("flipkart") ||
        t.includes("purchase")
    ) return "<i data-lucide='shopping-bag'></i> Shopping";

    // 💊 Health
    if (
        t.includes("medicine") ||
        t.includes("hospital") ||
        t.includes("doctor") ||
        t.includes("pharmacy")
    ) return "<i data-lucide='heart-pulse'></i> Health";

    return "<i data-lucide='package'></i> Other";
}

renderGroups();