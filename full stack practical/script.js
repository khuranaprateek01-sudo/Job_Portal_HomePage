let taskName = document.getElementById("taskName");
let priority = document.getElementById("priority");
let taskList = document.getElementById("taskList");

let addTaskBtn = document.getElementById("addTaskBtn");
let showAll = document.getElementById("showAll");
let showCompleted = document.getElementById("showCompleted");
let showPending = document.getElementById("showPending");


addTaskBtn.addEventListener("click", function(){

    if(taskName.value === ""){
        alert("Enter Task Name");
        return;
    }

    let li = document.createElement("li");
    li.innerText = taskName.value + " (" + priority.value + ") ";

    li.setAttribute("data-status","pending");

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";

    completeBtn.addEventListener("click", function(){
        li.style.textDecoration = "line-through";
        li.setAttribute("data-status","completed");
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskName.value = "";
});


showAll.addEventListener("click", function(){

    let tasks = taskList.children;

    for(let i=0;i<tasks.length;i++){
        tasks[i].style.display = "list-item";
    }
});


showCompleted.addEventListener("click", function(){

    let tasks = taskList.children;

    for(let i=0;i<tasks.length;i++){

        if(tasks[i].getAttribute("data-status") === "completed"){
            tasks[i].style.display = "list-item";
        }
        else{
            tasks[i].style.display = "none";
        }
    }
});


showPending.addEventListener("click", function(){

    let tasks = taskList.children;

    for(let i=0;i<tasks.length;i++){

        if(tasks[i].getAttribute("data-status") === "pending"){
            tasks[i].style.display = "list-item";
        }
        else{
            tasks[i].style.display = "none";
        }
    }
});