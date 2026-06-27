const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = task.completed ? "task-item completed" : "task-item";

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-actions">

                <button class="complete-btn" data-index="${index}">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn" data-index="${index}">
                    Edit
                </button>

                <button class="delete-btn" data-index="${index}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

    saveTasks();
}

// Add Task
addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    displayTasks();

});

// Press Enter
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTaskBtn.click();

    }

});

// Event Delegation
taskList.addEventListener("click", function (e) {

    const index = e.target.dataset.index;

    if (e.target.classList.contains("delete-btn")) {

        tasks.splice(index, 1);

    }

    else if (e.target.classList.contains("complete-btn")) {

        tasks[index].completed = !tasks[index].completed;

    }

    else if (e.target.classList.contains("edit-btn")) {

        const newTask = prompt("Edit Task", tasks[index].text);

        if (newTask !== null && newTask.trim() !== "") {

            tasks[index].text = newTask.trim();

        }

    }

    displayTasks();

});

// Filter Buttons
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

// Initial Load
displayTasks();