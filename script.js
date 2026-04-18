// To-Do List Functionality with Local Storage

// Function to load todos from local storage
function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => addTodoToDOM(todo));
}

// Function to add todo to the DOM
function addTodoToDOM(todo) {
    const todoList = document.getElementById('todo-list');
    const todoItem = document.createElement('li');
    todoItem.innerText = todo;
    todoList.appendChild(todoItem);
}

// Function to add a new todo
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todo = todoInput.value;
    if (todo) {
        addTodoToDOM(todo);
        saveTodoToLocalStorage(todo);
        todoInput.value = '';
    }
}

// Function to save todo to local storage
function saveTodoToLocalStorage(todo) {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Event listener for the add button
document.getElementById('add-button').addEventListener('click', addTodo);
// Load todos on page load
loadTodos();