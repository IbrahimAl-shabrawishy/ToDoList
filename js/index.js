const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("btn");
const tasksContainer = document.getElementById("tasks");

let arr = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  arr.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

function renderTasks() {
  tasksContainer.innerHTML = "";

  if (arr.length === 0) {
    tasksContainer.innerHTML = `<p class="text-center text-white opacity-50 my-3">No tasks yet. Add your first task!</p>`;
    return;
  }

  for (let i = 0; i < arr.length; i++) {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add(
      "task",
      "px-4",
      "d-flex",
      "justify-content-between",
      "w-75",
      "m-auto",
      "shadow",
      "align-items-center",
      "p-2",
      "rounded-4",
      "mb-2",
    );

    taskDiv.innerHTML = `
      <p class="task-text m-0 p-0 ${arr[i].completed ? "text-decoration-line-through opacity-50" : ""}">
        ${arr[i].text}
      </p>
      <div>
        <i class="fa-${arr[i].completed ? "solid" : "regular"} fa-circle-check" 
           title="Mark as complete" 
           data-id="${arr[i].id}" 
           data-action="toggle">
        </i>
        <i class="fa-solid fa-trash" 
           title="Delete task" 
           data-id="${arr[i].id}" 
           data-action="delete">
        </i>
      </div>
    `;

    tasksContainer.appendChild(taskDiv);
  }
}

tasksContainer.addEventListener("click", function (e) {
  const icon = e.target.closest("i");
  if (!icon) return;

  const id = Number(icon.dataset.id);
  const action = icon.dataset.action;

  if (action === "delete") {
    deleteTask(id);
  } else if (action === "toggle") {
    toggleTask(id);
  }
});

function deleteTask(id) {
  arr = arr.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = arr.find((task) => task.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(arr));
}
