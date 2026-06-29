const input = document.getElementById("todoInput");

const addButton = document.getElementById("addButton");

const todoList = document.getElementById("todoList");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

const removeCompletedButton = document.getElementById("clearCompletedButton");


let todos = [];
let hideCompleted = false;

let addTodo = () => {
    const todoText = input.value.trim();
    if (todoText !== "") {
        todos.push({ text: todoText, completed: false });
        input.value = "";
        renderTodos();
    }
};

let updateProgress = () => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;

    const percent = total === 0 ? 0 : (completed / total) * 100;

    const progressFill = document.getElementById("progressFill");

    progressFill.style.width = percent + "%";

    progressText.textContent = `${completed} out of ${total} tasks done`;
};

let deleteTodo = (id) => {
    todos.splice(id, 1);
    renderTodos();
};

let toggleTodo = (id) => {
    todos[id].completed = !todos[id].completed;
    renderTodos();
};

function editTodo(button, index) {

    const li = button.parentElement;

    const span = li.querySelector("span");

    const input = document.createElement("input");

    input.type = "text";
    input.value = todos[index].text;
    input.className = "edit-input";

    li.replaceChild(input, span);

    input.focus();

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            saveTodo(button, input, index);
        }
    });

    // Change button icon to save
    button.innerHTML = '<i class="fa-solid fa-check"></i>';

    // Next click saves
    button.onclick = () => saveTodo(button, input, index);
}

function saveTodo(button, input, index) {

    const value = input.value.trim();

    if (value !== "") {
        todos[index].text = value;
    }

    renderTodos();
}

function updateButtonText() {
    removeCompletedButton.textContent = hideCompleted ? "Show all" : "Remove checked";
}

let renderTodos = () => {
    todoList.innerHTML = "";

    if (todos.length === 0) {
        todoList.innerHTML = `<p id="emptyMessage">No tasks yet</p>`;
        updateProgress();
    } else {
        
    let filtered = hideCompleted
        ? todos.filter(t => !t.completed)
        : todos;

    filtered.forEach((todo, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? "checked" : ""} onchange="toggleTodo(${index})">
            <span ${todo.completed ? "style='text-decoration: line-through;'" : ""}>${todo.text}</span>
            <button onclick="editTodo(this, ${index})"><i class="fa-solid fa-pen"></i></button>
            <button onclick="deleteTodo(${index})"><i class="fa-solid fa-trash"></i></button>
        `;

        li.className = todo.completed ? "completed" : "";

        todoList.appendChild(li);
    });
    updateButtonText();
    updateProgress();
    }
};


addButton.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            addButton.click();
        }
    });

removeCompletedButton.addEventListener("click", () => {
    hideCompleted = !hideCompleted;
    renderTodos();
});

