javascript
const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    const filterValue = filter.value;

    let filteredTodos = todos;

    if (filterValue === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    if (filterValue === "pending") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    filteredTodos.forEach((todo, index) => {

        const div = document.createElement("div");
        div.classList.add("list-item");

        div.innerHTML = `
            <span class="${todo.completed ? 'completed' : ''}">
                ${todo.task}
            </span>

            <div>
                <button onclick="toggleTodo(${index})">
                    ${todo.completed ? 'Batal' : 'Selesai'}
                </button>

                <button onclick="deleteTodo(${index})">
                    Hapus
                </button>
            </div>
        `;

        todoList.appendChild(div);
    });
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

todoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    todos.push({
        task: taskInput.value,
        completed: false
    });

    saveTodos();
    renderTodos();

    todoForm.reset();
});

filter.addEventListener("change", renderTodos);

renderTodos();