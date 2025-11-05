const input: HTMLInputElement = document.getElementById('inputbox') as HTMLInputElement;
const button: HTMLElement = document.getElementById('add')!;
const todoList: HTMLElement = document.getElementById('todoList')!;
    
// array to store the tasks
let todos: string[] = [];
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


function AddTodo(todo: string): void {
    let list: HTMLLIElement = document.createElement('li');
    todoList.appendChild(list);
    list.innerText = todo;
    let span: HTMLSpanElement = document.createElement('span');
    span.innerText = "\u00d7";
    list.appendChild(span);


    todoList.addEventListener('click', (e: Event) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'LI') {
            target.classList.add("checked");
        }
        else if (target.tagName === "SPAN") {
            target.parentElement!.remove();
        }
    });


    todoList.addEventListener('dblclick', (e: Event) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'LI') {
            target.classList.remove('checked');
        }
    });


    span.addEventListener('click', () => {
        remove(todo);
    });
}


function remove(todo: string): void {
    let index: number = todos.indexOf(todo);
    if (index > -1) {
        todos.splice(index, 1);
    }
}