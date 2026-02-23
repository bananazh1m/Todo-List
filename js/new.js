const todo_control = document.querySelector('.todo-control'),
    header_input = document.querySelector('.header-input'),
    todo_list = document.querySelector('.todo-list'),
    todo_completed = document.querySelector('.todo-completed');

let submitButton = document.querySelector('.header-button');

let todo_data = JSON.parse(localStorage.getItem("todo_saved")) || [];


function addToDo(){
    todo_list.innerHTML = "";
    todo_completed.innerHTML = "";

    todo_data.forEach((item, index) => {

        let li = document.createElement("li");
        li.classList.add("todo-item");
        li.dataset.index = index;

        li.innerHTML = `
            <span class="text-todo">${item.value}</span>
            <div class="todo-buttons">
                <button class="todo-remove"></button>
                <button class="todo-complete"></button>
            </div>
        `;

       
        if(item.completed){
            todo_completed.append(li);
        } else {
            todo_list.append(li);
        }
    });
    localStorage.setItem("todo_saved", JSON.stringify(todo_data));
}

addToDo();

submitButton.addEventListener('click', function(event){
    event.preventDefault();

    if(header_input.value.trim() === "") return;

    todo_data.push({
        value: header_input.value,
        completed: false,
    });

    header_input.value = "";
    addToDo();
});



document.addEventListener('click', function(e){
    if(e.target.classList.contains('todo-complete')){

        const li = e.target.closest('.todo-item');
        const index = li.dataset.index;

   
        todo_data[index].completed = !todo_data[index].completed;

        addToDo();
    }else if(e.target.classList.contains('todo-remove')){

        const li = e.target.closest('.todo-item');
        const index = li.dataset.index;

        todo_data.splice(index, 1);

        addToDo();
    }
});

