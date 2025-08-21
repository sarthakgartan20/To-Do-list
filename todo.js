let bdy = document.querySelector("body");
bdy.style.cssText = "border:4px solid black; height:70vh; width:80vw ; margin:0 auto; margin-top:20px; ";
bdy.style.backgroundColor = "#1b2651";

let span = document.querySelectorAll("span");
let div = document.querySelectorAll("#borders")[0];
span.forEach(s => {
    s.style.cssText = "display:inline-block; width:25%; border:2px solid black;border-radius:15px; text-align:center; margin:20px; height:50%; padding:0px; background-color:  #E6C17A;";
    console.log(s);
    s.style.overflow = "auto";
});

div.style.cssText = "display:flex; justify-content: space-evenly; height:100%";
let taksli = document.getElementById("taskli");
let button = document.getElementById("btn");
let inputField = document.getElementById("inpt");

// save tasks to browser storage
function saveTasks() {
    let tasks = [];
    let taskDivs = taksli.querySelectorAll(".task-item");
    for (let i = 0; i < taskDivs.length; i++) {
        let text = taskDivs[i].querySelector(".task-text").innerText;
        // remove numbers before saving
        let cleanText = text.replace(/^\d+\.\s*/, '');
        tasks.push(cleanText);
    }
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// load saved tasks when page opens
function loadTasks() {
    let saved = localStorage.getItem("todoTasks");
    if (saved) {
        let tasks = JSON.parse(saved);
        for (let i = 0; i < tasks.length; i++) {
            makeTaskDiv(tasks[i]);
        }
    }
}

// create a new task div with buttons
function makeTaskDiv(taskText) {
    let taskDiv = document.createElement("div");
    taskDiv.className = "task-item";
    taskDiv.style.cssText = "display: flex; justify-content: space-between; align-items: center; margin: 10px 0; padding: 10px; background-color: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);";
    
    let textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.innerText = taskText;
    textSpan.style.cssText = "flex: 1; margin-right: 10px; color: black;";
    
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.style.cssText = "background-color: #4CAF50; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px; cursor: pointer;";
    
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.style.cssText = "background-color: #f44336; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;";
    
    // edit button click
    editBtn.onclick = function() {
        let newText = prompt("Change task to:", taskText);
        if (newText != null && newText.trim() != "") {
            textSpan.innerText = newText.trim();
            saveTasks();
            updateTaskNumbers();
        }
    };
    
    // delete button click
    delBtn.onclick = function() {
        if (confirm("Really delete this task?")) {
            taksli.removeChild(taskDiv);
            saveTasks();
            updateTaskNumbers();
        }
    };
    
    taskDiv.appendChild(textSpan);
    taskDiv.appendChild(editBtn);
    taskDiv.appendChild(delBtn);
    
    taksli.appendChild(taskDiv);
}

// add new task function
function addTask() {
    let inputValue = inputField.value.trim();
    if (inputValue == "") {
        alert("Cant add empty task!");
        return;
    }
    
    // FIXED: Better duplicate checking
    let existingTasks = taksli.querySelectorAll(".task-item");
    let foundDuplicate = false;
    
    for (let i = 0; i < existingTasks.length; i++) {
        let existingText = existingTasks[i].querySelector(".task-text").innerText;
        // remove numbers for comparison
        let cleanExistingText = existingText.replace(/^\d+\.\s*/, '');
        
        if (inputValue == cleanExistingText) {
            foundDuplicate = true;
            // remove existing task
            taksli.removeChild(existingTasks[i]);
            break; // exit loop after finding first duplicate
        }
    }
    
    // always add the task (either new or moved duplicate)
    inputField.value = '';
    makeTaskDiv(inputValue);
    updateTaskNumbers();
    saveTasks();
}

// update task numbers
function updateTaskNumbers() {
    let taskDivs = taksli.querySelectorAll(".task-item");
    for (let i = 0; i < taskDivs.length; i++) {
        let textSpan = taskDivs[i].querySelector(".task-text");
        let currentText = textSpan.innerText;
        // remove existing number if present
        let cleanText = currentText.replace(/^\d+\.\s*/, '');
        // add new number
        textSpan.innerText = (i + 1) + ". " + cleanText;
    }
}

// load tasks when page starts
loadTasks();

// button clicks
button.onclick = addTask;

// enter key to add task
inputField.addEventListener("keypress", function(e) {
    if (e.key == "Enter") {
        addTask();
    }
});

// update numbers after loading
updateTaskNumbers();