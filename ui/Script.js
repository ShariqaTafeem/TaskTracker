let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <div>
        <strong>${task.title}</strong><br/>
        <small>${task.desc}</small>
      </div>
      <div class="action-btns">
        <button onclick="markCompleted(${index})">${task.completed ? "Undo" : "Done"}</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();

  if (title === "") {
    alert("Please enter a task title!");
    return;
  }

  tasks.push({ title, desc, completed: false });
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
  renderTasks();
}

function markCompleted(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

document.getElementById("addBtn").addEventListener("click", addTask);
renderTasks();
