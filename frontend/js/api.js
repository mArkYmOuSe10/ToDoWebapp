// ----------------- GLOBAL VARIABLES ----------------- 

const $taskForm = document.getElementById("taskForm");
const $toDoList = document.getElementById("toDoList");
const $completedList = document.getElementById("completedList");


// ----------------- RESET FUNCTION -----------------
function resetForm(){
    $taskForm.reset();
}


//------------------ EVENT LISTENERS -----------------

window.addEventListener("DOMContentLoaded", () => {
    displayTask();
});

$taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    createNewTask();

});

[$toDoList, $completedList].forEach(list => {
  list.addEventListener("click", (event) => {
    if(event.target.classList.contains("done")){
        const taskId = event.target.getAttribute("data-id");
        completeTask(taskId);
    } 

    else if(event.target.classList.contains("notDone")){ 
        const taskId = event.target.getAttribute("data-id");
        taskNotComplete(taskId);

    }

    else if(event.target.classList.contains("delete")){
        const taskId = event.target.getAttribute("data-id");
        deleteTask(taskId);
    }

  });     
});

// ----------------- EXAMPLE API  -----------------

async function exampleAPI(){
    const response = await fetch("http://localhost:3000/api/test");
    const data = await response.text();
    
    console.log(data);

}
exampleAPI();

// ----------------- DISPLAY TASK -----------------
async function displayTask(){

    try {
        const response = await fetch("http://localhost:3000/api/tasks");
        if(!response.ok){
            throw new Error("Failed to get task: " + response.status);
        }
        const data = await response.json();
      

    function formatTask(task){

    //Creating a list item element
     const li = document.createElement("li");
      //Adding classes to the list items class list (formatting)
        li.classList.add('card', 'p-3', 'shadow-sm', 'mt-2');
        //Chedking whether task.completed is true or false (adds to class list if true)
        const done = task.completed ? "text-decoration-line-through opacity-50" : "";
        //Adding the inner HTML to the list item (titles, description, date created, etc.)
        li.innerHTML = `
        <div class="d-flex justify-content-between align-items-start">
        <h4 class="${done} col-11">${task.title}</h4>
        <button data-id="${task.id}" type="button" class="btn-close delete" aria-label="Close"></button>
      </div>
      <p class="${done}">${task.description}</p>
      <p class="${done}"><strong>Due: </strong>${task.dueDate}</p>
      <div class="d-flex justify-content-between align-items-end">
        <div>
          ${
            task.completed ? `<button data-id="${task.id}" class="btn btn-primary shadow-sm notDone" type="button">Not done</button>`
            : 
            `
              <button data-id="${task.id}" class="btn btn-primary shadow-sm edit" type="button">Edit</button>
              <button data-id="${task.id}" class="btn btn-primary shadow-sm done" type="button">Done</button>
            `
          }
        </div>
        <p class="m-0 ${done}"><strong>Created on: </strong>${task.dateCreated}</p>
      </div>
        `;

        return li;  


        }

        $toDoList.innerHTML = "";
        $completedList.innerHTML = "";

        const tasks = data;

        tasks.forEach(task => {
            const formattedTask = formatTask(task);
            task.completed ? $completedList.appendChild(formattedTask) : $toDoList.appendChild(formattedTask);
         });
         resetForm();

} catch (error) {
    console.error(`ERROR, ${error}`)
}

}


// Creating a new task ( in frontend)

async function createNewTask() {
     const taskDetails = {
        title: $taskForm.taskName.value.trim(),
        description: $taskForm.taskDescription.value.trim(),
        dueDate: $taskForm.dueDate.value
    };

    if (!taskDetails.title || !taskDetails.description || !taskDetails.dueDate){
        return alert("All fields required");
    }

    try{
        const response = await fetch("http://localhost:3000/api/tasks/todo", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskDetails)
         });

        if(!response.ok){
            throw new Error(`Failed to create task: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        displayTask();


    }catch (error){
        console.error(`ERROR: ${error}`);

}


}


//Updating task (complete)
function completeTask(taskId){
    const task = tasks.find(task => task.id == taskId);
    if(task){
        task.completed = true;
    }

    displayTask();
}

//Updating task (not complete) 
function taskNotComplete(taskId){
    const task = tasks.find(task => task.id == taskId);
    if(task){
        task.completed = false;
      
    }

    displayTask();
}

function deleteTask(taskId){
    const taskIndex = tasks.findIndex(task => task.id == taskId);
    if(taskIndex !== -1){
        tasks.splice(taskIndex, 1);
        displayTask();
    }
}

