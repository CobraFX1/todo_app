// DOM Elements
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const darkModeBtn = document.getElementById("darkModeBtn");

// Add new task
todoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const task = todoInput.value.trim();
    if(task) {
        addTodo(task);
        todoInput.value = "";
    }
});

// Add task to list
function addTodo(task) {
    const li = document.createElement("li");
    li.textContent = task;

    // Mark task as done
    li.addEventListener("click", function() {
        li.classList.toggle("done");
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

// Dark Mode toggle
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change icon
    darkModeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
