const app = document.getElementById("app");

let tasks = JSON.parse(localStorage.getItem("todo-tasks") || "[]"); //read the saved tasks from the browser using name "todolist"
let editingTask = null; // remeberm which task user are editing and also null means no existing task is selected 

const heading = document.createElement("h1"); // create a heading and give it the text user will see
heading.textContent = "To-Do List";

const addButton = createButton("Add"); 

const taskForm = document.createElement("form"); // create the form for typing a task
taskForm.hidden = true; // keeps hidden when page opens

const taskLabel = document.createElement("label"); // create the task label and text fild 
taskLabel.htmlFor = "task-input";  // htmlfor connects this lebel to the input with the ID
taskLabel.textContent = "Task";

const taskInput = document.createElement("input"); // creats the input box where user type
taskInput.id = "task-input";  
taskInput.type = "text";
taskInput.required = true; // tells the browser the filed must be filled before saving 

const saveButton = createButton("Save", "submit"); //cretas the save button with type submite
taskForm.append(taskLabel, taskInput, saveButton); //puts the label, text field and button inside form 

const taskList = document.createElement("ul"); // create a list that will hold the task cards
taskList.id = "task-list"; 

app.append(heading, addButton, taskForm, taskList); // put everything inside the <main id="app"> in the order

addButton.addEventListener("click", function () {    // waits for a user to click on add button then run function inside a block
    openForm(null);                                  // passing null values when new task or card created 
});

taskForm.addEventListener("submit", function (event) {  // runs this function when the form is submitted by clicking save button
    event.preventDefault();  //stops the browsers normal form submission , so page statys open

    const text = taskInput.value.trim();  // read what user typed and  "trim removes spaces form both ends"

    if (text === "") {  // if the user typed only spaces the trimmed text is empty 
        taskInput.focus();
        return;
    }

    if (editingTask === null) {  //if no any task is for editing the adds a new task to the array
        tasks.push({ text: text }); //  makes one task object , first text is filed name ,second text is the values that user typed 
    } else {
        editingTask.text = text; // while editing replace the words as per users and update it in existing task
    }

    closeForm(); // hide and clear the form 
    saveTasks(); // stores the list and redraw the cards
});

function createButton(text, type = "button") {  //reuse the function whenever app needs button
    const button = document.createElement("button"); 
    button.textContent = text;
    button.type = type;
    return button; // give the final output back to the line where function is called 
}

function openForm(task) {  // opens the same form for editing and adding
    editingTask = task;
    taskInput.value = task === null ? "" : task.text; // if task is null , use empty text
    taskForm.hidden = false; // show the form and put the typing cursor inside the tet filed 
    taskInput.focus();
}

function closeForm() {  // clear the task and hide the form 
    editingTask = null;
    taskForm.reset();
    taskForm.hidden = true;
}

function createTaskCard(task) {  //build one card for the task 
    const card = document.createElement("li"); // li is an one item inside in list
    card.className = "task-card"; // here each item is a task card 

    const taskText = document.createElement("p"); // arrenge the saved task text inside in form
    taskText.textContent = task.text;

    const editButton = createButton("Edit"); // this edit buttons opens the form where card is alrady inside it or completed 
    editButton.addEventListener("click", function () {
        openForm(task);
    });

    const deleteButton = createButton("Delete"); // this delete button removes the card from the task forms 
    deleteButton.addEventListener("click", function () {
        tasks = tasks.filter(function (savedTask) { 
            return savedTask !== task;
        });

        if (editingTask === task) {  // if the deleted task is currently open for editing then close the form
            closeForm();
        }

        saveTasks(); // save the shorter list and redraw the cards
    });

    card.append(taskText, editButton, deleteButton);  //put the users typed data and two buttons inside a card
    return card;  // return the card
}

function renderTasks() {  // display the task list as card on the page 
    taskList.replaceChildren();  // clear the cards on screen , the task still exist in array 

    tasks.forEach(function (task) {  // runs the fuction once per task in array 
        taskList.append(createTaskCard(task));  // with three task , this display a three cards 
    });
}

function saveTasks() {  // save and update when users sees
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));  // JSON converts array to text beccuse localstorage stores the text
    renderTasks(); // browser keeps that text under the name  todo-tasks
}

renderTasks();  