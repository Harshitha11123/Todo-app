let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    { id: 1, text: "Complete project", status: "todo", due: "2026-04-02" },
    { id: 2, text: "Apply for jobs", status: "progress", due: "2026-04-03" },
    { id: 3, text: "Practice coding", status: "done", due: "2026-04-01" }
];

let draggedTaskId = null;

// Save
const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

// Render
const renderTasks = () => {
    document.getElementById("todo").innerHTML = "";
    document.getElementById("progress").innerHTML = "";
    document.getElementById("done").innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "card";
        if (task.status === "done") div.classList.add("done");

        div.draggable = true;
        div.ondragstart = () => draggedTaskId = task.id;

        div.innerHTML = `
            <strong>${task.text}</strong>
            <small>Due: ${task.due}</small>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;

        document.getElementById(task.status).appendChild(div);
    });
};

// Add Task
const addTask = () => {
    const text = document.getElementById("taskInput").value;
    const due = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (!text || !due) return alert("Enter all fields");

    const newTask = {
        id: Date.now(),
        text,
        status,
        due
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
};

// Delete
const deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
};

// Drag & Drop
const allowDrop = (e) => e.preventDefault();

const drop = (e) => {
    const column = e.currentTarget.querySelector("div").id;

    const task = tasks.find(t => t.id === draggedTaskId);
    if (task) {
        task.status = column;
        saveTasks();
        renderTasks();
    }
};

// Reminder
const checkReminders = () => {
    const today = new Date().toISOString().split("T")[0];

    tasks.forEach(task => {
        if (task.due === today && task.status !== "done") {
            alert(`Reminder: ${task.text} is due today!`);
        }
    });
};

// Init
renderTasks();
checkReminders();