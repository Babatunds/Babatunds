const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filterBtns = document.querySelectorAll(".filters button");
const toggleTheme = document.getElementById("toggle-theme");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    if (
      (filter === "active" && task.completed) ||
      (filter === "completed" && !task.completed)
    )
      return;

    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task ${task.completed ? "completed" : ""}">
        <input type="checkbox" ${task.completed ? "checked" : ""} data-id="${index}" />
        <span>${task.text}</span>
      </div>
      <div class="actions">
        <button onclick="editTask(${index})">✏</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const errorDiv = document.getElementById("error-message");
  if (!text) {
    if (errorDiv) errorDiv.textContent = "please enter a task";
    return;
  }
  if (errorDiv) errorDiv.textContent = "";
  tasks.push({ text, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText !== null) {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

taskList.addEventListener("click", (e) => {
  if (e.target.type === "checkbox") {
    const id = e.target.getAttribute("data-id");
    tasks[id].completed = !tasks[id].completed;
    saveTasks();
    renderTasks();
 
    if (tasks[id].completed && typeof confetti === "function") {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }
});

addBtn.addEventListener("click", addTask);

filterBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelector(".filters button.active")
      .classList.remove("active");
    btn.classList.add("active");
    renderTasks(btn.getAttribute("data-filter"));
  })
);

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggleTheme.textContent = document.body.classList.contains("light") ? "☀" : "🌙";
});

renderTasks();