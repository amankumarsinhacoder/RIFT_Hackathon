let team = [];
let tasks = [];

function updateCounts() {
    document.getElementById("member-count").innerText = team.length;
    document.getElementById("task-count").innerText = tasks.length;
}

function addMember() {
    let name = document.getElementById("member-name").value;
    let skill = document.getElementById("member-skill").value;
    if(!name) return;

    team.push({ name, skill, assignedTask: null });
    
    let list = document.getElementById("team-list");
    let li = document.createElement("li");
    li.setAttribute("data-skill", skill);
    li.innerHTML = `<span>${name}</span> <span class="skill-tag">${skill}</span>`;
    list.appendChild(li);

    document.getElementById("member-name").value = "";
    updateCounts();
}

function addTask() {
    let desc = document.getElementById("task-desc").value;
    let req = document.getElementById("task-req").value;
    if(!desc) return;

    tasks.push({ desc, req });

    let list = document.getElementById("task-list");
    let li = document.createElement("li");
    li.setAttribute("data-skill", req); 
    li.innerHTML = `<span>${desc}</span> <span class="skill-tag">${req}</span>`;
    list.appendChild(li);

    document.getElementById("task-desc").value = "";
    updateCounts();
}

function startAutoAssign() {
    if (team.length === 0 || tasks.length === 0) return alert("System requires data input.");

    let resultContainer = document.getElementById("assignment-result");
    resultContainer.innerHTML = "";
    document.getElementById("loader").classList.remove("hidden");
    
    setTimeout(() => {
        document.getElementById("loader").classList.add("hidden");
        performAssignment();
    }, 1500);
}

function performAssignment() {
    let resultContainer = document.getElementById("assignment-result");

    team.forEach(p => p.assignedTask = null);

    tasks.forEach(task => {
        let match = team.find(person => person.skill === task.req && person.assignedTask === null);
        let card = document.createElement("div");
        card.className = "assignment-card";

        if (match) {
            match.assignedTask = task.desc;
            card.innerHTML = `
                <div style="font-size:0.9rem; color:#aaa;">${task.desc}</div>
                <div style="font-size:1.1rem; font-weight:bold; color:white;">
                    ✅ Assigned to ${match.name}
                </div>
            `;
            card.style.borderLeft = "4px solid #55efc4"; 
        } else {
            card.innerHTML = `
                <div style="font-size:0.9rem; color:#aaa;">${task.desc}</div>
                <div style="font-size:1.1rem; font-weight:bold;" class="fail">
                    ⚠️ No Match Found
                </div>
            `;
            card.style.borderLeft = "4px solid #ff7675"; 
        }
        resultContainer.appendChild(card);
    });
}