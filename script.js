let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter="all"){
    const taskList = document.getElementById("taskList");
    taskList.innerHTML="";

    let filteredTasks = tasks.filter(task=>{
        if(filter==="completed") return task.completed;
        if(filter==="pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach((task,index)=>{
        const li = document.createElement("li");

        li.innerHTML = `
        <div class="${task.completed ? 'completed' : ''}">
            <strong>${task.name}</strong><br>
            <small>${task.date || ''}</small>
        </div>

        <div class="actions">
            <button class="complete" onclick="toggleTask(${index})">✓</button>
            <button class="edit" onclick="editTask(${index})">Edit</button>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
        </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function addTask(){
    const input = document.getElementById("taskInput");
    const date = document.getElementById("taskDate");

    if(input.value.trim()===""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        name:input.value,
        date:date.value,
        completed:false
    });

    saveTasks();
    renderTasks();

    input.value="";
    date.value="";
}

function toggleTask(index){
    tasks[index].completed=!tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index){
    let updated = prompt("Edit Task", tasks[index].name);

    if(updated){
        tasks[index].name = updated;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

function updateStats(){
    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText =
        tasks.filter(task=>task.completed).length;
}

function filterTasks(type){
    renderTasks(type);
}

renderTasks();