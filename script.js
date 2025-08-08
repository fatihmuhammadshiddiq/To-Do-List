let tasks = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) return;

  tasks.push({
    text: task,
    date: date,
    done: false,
  });

  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");

    const taskCell = document.createElement("td");
    taskCell.textContent = task.text;
    if (task.done) taskCell.classList.add("done");

    const dateCell = document.createElement("td");
    dateCell.textContent = task.date;

    const statusCell = document.createElement("td");
    statusCell.textContent = task.done ? "Done" : "Pending";

    const actionsCell = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteTask(index);

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.done ? "Undo" : "Done";
    toggleBtn.onclick = () => toggleStatus(index);

    actionsCell.appendChild(editBtn);
    actionsCell.appendChild(deleteBtn);
    actionsCell.appendChild(toggleBtn);

    row.appendChild(taskCell);
    row.appendChild(dateCell);
    row.appendChild(statusCell);
    row.appendChild(actionsCell);

    list.appendChild(row);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  if (confirm("Are you sure to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

function toggleStatus(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function filterTasks(mode) {
  // optional feature placeholder
  alert("Filter mode: " + mode + " (not yet implemented)");
}