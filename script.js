const input = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const removeCompletedButton = document.getElementById("clearCompletedButton");

let todos = [];
let hideCompleted = false;

/* ---------------------------
   ADD TODO
----------------------------*/
function addTodo() {
    const text = input.value.trim();

    if (!text) return;

    todos.push({
        id: crypto.randomUUID(),
        text,
        completed: false
    });

    input.value = "";
    renderTodos();
}

/* ---------------------------
   DELETE TODO
----------------------------*/
function deleteTodo(id) {
    todos.splice(id, 1);
    renderTodos();
}

/* ---------------------------
   TOGGLE TODO
----------------------------*/
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    todo.completed = !todo.completed;
    renderTodos();
}

/* ---------------------------
   EDIT TODO
----------------------------*/
function editTodo(id, li, span) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const input = document.createElement("input");
    input.type = "text";
    input.value = todo.text;
    input.className = "edit-input";

    li.replaceChild(input, span);
    input.focus();

    const save = () => {
        const newValue = input.value.trim();
        if (newValue) todo.text = newValue;
        renderTodos();
    };

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") save();
    });
}

/* ---------------------------
   PROGRESS
----------------------------*/
function updateProgress() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;

    const percent = total === 0 ? 0 : (completed / total) * 100;

    progressFill.style.width = percent + "%";
    progressText.textContent = `${completed} out of ${total} tasks done`;
}

/* ---------------------------
   BUTTON TEXT
----------------------------*/
function updateButtonText() {
    removeCompletedButton.textContent = hideCompleted
        ? "Show all"
        : "Remove checked";
}

/* ---------------------------
   RENDER
----------------------------*/
function renderTodos() {
    todoList.innerHTML = "";

    const filtered = hideCompleted
        ? todos.filter(t => !t.completed)
        : todos;

    if (filtered.length === 0) {
        todoList.innerHTML = `<p id="emptyMessage">No tasks yet</p>`;
        updateProgress();
        updateButtonText();
        return;
    }

    filtered.forEach(todo => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const span = document.createElement("span");
        span.textContent = todo.text;
        if (todo.completed) span.classList.add("completed-text");

        const editBtn = document.createElement("button");
        editBtn.innerHTML = `<i class="fa-solid fa-pen"></i>`;
        editBtn.addEventListener("click", () =>
            editTodo(todo.id, li, span)
        );

        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        deleteBtn.addEventListener("click", () =>
            deleteTodo(todo.id)
        );

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });

    updateProgress();
    updateButtonText();
}

/* ---------------------------
   EVENTS
----------------------------*/
addButton.addEventListener("click", addTodo);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTodo();
});

removeCompletedButton.addEventListener("click", () => {
    hideCompleted = !hideCompleted;
    renderTodos();
});