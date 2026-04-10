let groupData = JSON.parse(localStorage.getItem("groups_v1")) || [];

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
        id: Date.now(),  // simple unique id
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
        `;

        box.appendChild(div);
    });
}

renderGroups();