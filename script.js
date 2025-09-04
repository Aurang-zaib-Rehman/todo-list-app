const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-btn");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const dateElement = document.getElementById("date");
const filters = document.querySelectorAll(".filter");
const emptyState = document.querySelector(".empty-state");

let todos = [];
let currentFilter = "all";

addTaskBtn.addEventListener("click", () => {
    addTodo(taskInput.value);
});

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo(taskInput.value);
    }
});

clearCompletedBtn.addEventListener("click", clearCompleted)

function addTodo(text) {
    if (text.trim() === "") return

    const todo = {
        id: Date.now(),
        text,               // use this because it is same 
        // text:text.now()
        completed: false
    }

    todos.push(todo) // update teh array

    //update the local storage 

    saveTodos()              //update the local storage 
    renderTodos()         //update the ui
    taskInput.value = "";
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos))
    updateItemsCount()
    checkEmptyState()
}

function updateItemsCount() {
    const uncompletedtodos = todos.filter(todo => !todo.completed)
    itemsLeft.textContent = `${uncompletedtodos.length} item${
        uncompletedtodos.length !== 1 ? "s" : "" 
    } left `
}

function checkEmptyState() {
    const filteredTodos = filterTodos(currentFilter);
    if (filteredTodos.length === 0) emptyState.classList.remove("hidden")
    else emptyState.classList.add("hidden")
}

function filterTodos(filter) {
    switch (filter) {
        case "active":
            return todos.filter((todo) => !todo.completed );
        case "completed":
            return todos.filter((todo) => todo.completed );
        default:
            return todos;
    }
}

function renderTodos() {
    todosList.innerHTML = "";

    const filteredTodos = filterTodos(currentFilter)

    filteredTodos.forEach(todo => {
        const todoItem = document.createElement("li")
        todoItem.classList.add("todo-item")

        if (todo.completed) todoItem.classList.add("completed")

        const checkboxContainer = document.createElement("label")
        checkboxContainer.classList.add("checkbox-container")

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.classList.add("todo-checkbox")
        checkbox.checked = todo.completed
        checkbox.addEventListener("change", () => {
            toggleTodo(todo.id)
        })

        const checkmark  = document.createElement("span")
        checkmark.classList.add("checkmark")

        checkboxContainer.appendChild(checkbox)
        checkboxContainer.appendChild(checkmark)

        const todoText = document.createElement("span")
        todoText.classList.add("todo-item-text")
        todoText.textContent = todo.text

        const deleteBtn = document.createElement("button")
        deleteBtn.classList.add("delete-btn")
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteBtn.addEventListener("click", () => {
            deleteTodo(todo.id)
        });

        todoItem.appendChild(checkboxContainer);
        todoItem.appendChild(todoText);
        todoItem.appendChild(deleteBtn);

        todosList.appendChild(todoItem);
    })
}

function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
}

function toggleTodo(id){
    todos = todos.map((todo) =>{
        if(todo.id === id){
            return {...todo, completed: !todo.completed};
        }
        return todo;
    });
    saveTodos();
    renderTodos();

} 

function deleteTodo(id){
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
    
} 

function loadTodos(){
    const storedTodos = localStorage.getItem("todos");
    if(storedTodos) todos = JSON.parse(storedTodos);
    renderTodos();
}

filters.forEach(filter => {
    filter.addEventListener("click", () =>{
        setActiveFilter(filter.getAttribute("data-filter"))
    });
});

function setActiveFilter(filterName){
    currentFilter = filterName

    filters.forEach(item =>{
        if(item.getAttribute("data-filter") === filterName){
            item.classList.add("active");
        }else{
            item.classList.remove("active");
        }
    })
    renderTodos();

}


function setDate(){
    const options =  { weekday: "long", month: "short", day: "numeric" }
    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-US",options);

}

window.addEventListener("DOMContentLoaded", () => {
    loadTodos()
    updateItemsCount();
    setDate();
});

