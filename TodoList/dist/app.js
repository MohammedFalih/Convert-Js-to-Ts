"use strict";
let input = document.getElementById('inputbox');
let button = document.getElementById('add');
let todoList = document.getElementById('todoList');
// array to store the tasks
let todos = [];
button.addEventListener('click', () => {
    if (input.value !== "") {
        todos.push(input.value);
        AddTodo(input.value);
        input.value = "";
    }
    else {
        window.alert("Enter a task");
    }
});
function AddTodo(todo) {
    let list = document.createElement('li');
    todoList.appendChild(list);
    list.innerText = todo;
    let span = document.createElement('span');
    span.innerText = "\u00d7";
    list.appendChild(span);
    todoList.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.classList.add("checked");
        }
        else if (e.target.tagName === "SPAN") {
            e.target.parentElement.remove();
        }
    });
    todoList.addEventListener('dblclick', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.classList.remove('checked');
        }
    });
    span.addEventListener('click', () => {
        remove(todo);
    });
}
function remove(todo) {
    let index = todos.indexOf(todo);
    if (index > -1) {
        todos.splice(index, 1);
    }
}
