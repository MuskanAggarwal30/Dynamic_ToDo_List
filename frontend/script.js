const API = "http://localhost:3000/tasks"
let tasks = []
let filter = "all"
function loadTasks() {
    fetch(API).then(res => res.json()).then(data => {
        tasks = data
        displayTasks()
    })
}
function addTask() {
    let title = document.getElementById("taskTitle").value
    let priority = document.getElementById("priority").value
    if (title === "") {
        alert("Task cannot be empty")
        return
    }
    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, priority })
    })
        .then(() => {
            document.getElementById("taskTitle").value = ""
            loadTasks()
        })
}
function displayTasks() {
    let list = document.getElementById("taskList")
    list.innerHTML = ""
    let filtered = tasks
    if (filter === "active")
        filtered = tasks.filter(t => !t.isDone)
    if (filter === "completed")
        filtered = tasks.filter(t => t.isDone)
    filtered.forEach(task => {
        let li = document.createElement("li")
        if (task.isDone) li.classList.add("completed")
        li.innerHTML = `
<input type="checkbox" ${task.isDone ? "checked" : ""} onclick="toggleTask(${task.id})">
<span class="${task.priority}">${task.title} (${task.priority})</span>
<div>
<button onclick="editTask(${task.id})">Edit</button>
<button onclick="deleteTask(${task.id})">Delete</button>
</div>
`
        list.appendChild(li)
    })
    updateCounter()
}
function deleteTask(id) {
    fetch(API + "/" + id, {
        method: "DELETE"
    })
        .then(() => loadTasks())
}
function toggleTask(id) {
    fetch(API + "/" + id + "/status", {
        method: "PATCH"
    })
        .then(() => loadTasks())
}
function editTask(id) {
    let newTitle = prompt("Enter new title")
    if (!newTitle) return
    fetch(API + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: newTitle })
    })
        .then(() => loadTasks())
}
function filterTasks(type) {
    filter = type
    displayTasks()
}
function updateCounter() {
    let total = tasks.length
    let completed = tasks.filter(t => t.isDone).length
    document.getElementById("counter").innerText =
        "Completed " + completed + " / Total " + total
}
loadTasks()
