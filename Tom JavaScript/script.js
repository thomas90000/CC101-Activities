let tasks = [
  { id: 1, title: "JavaScript Activity 1", subject: "Web Development", type: "Laboratory Activity", completed: false },
  { id: 2, title: "Chapter 3 Quiz", subject: "Data Structures", type: "Quiz", completed: true },
  { id: 3, title: "Midterm Examination", subject: "Database Management", type: "Examination", completed: false },
  { id: 4, title: "Women's History Presentation", subject: "Gender and Society", type: "Project", completed: false }
];

let nextId = 5;           // used to give every new task a unique id
let currentFilter = "all"; // "all", "pending", or "completed"

// ---------- DOM ELEMENTS ----------
const titleInput = document.getElementById("taskTitle");
const subjectInput = document.getElementById("taskSubject");
const typeSelect = document.getElementById("taskType");
const addBtn = document.getElementById("addBtn");
const errorMessage = document.getElementById("errorMessage");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = document.querySelectorAll(".filter-btn");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

// ---------- FUNCTIONS ----------

// Add a new task after checking that no field is empty
function addTask() {
  const title = titleInput.value.trim();
  const subject = subjectInput.value.trim();
  const type = typeSelect.value;

  if (title === "" || subject === "" || type === "") {
    errorMessage.textContent = "Please fill in the task title, subject name, and task type.";
    return;
  }

  const newTask = {
    id: nextId,
    title: title,
    subject: subject,
    type: type,
    completed: false
  };
  nextId++;
  tasks.push(newTask);

  // Clear the form
  titleInput.value = "";
  subjectInput.value = "";
  typeSelect.value = "";
  errorMessage.textContent = "";
  titleInput.focus();

  render();
}

// Switch a task between Pending and Completed
function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
      break;
    }
  }
  render();
}

// Remove a task from the array
function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}

// Change the active filter
function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  render();
}

// Recalculate the dashboard numbers
function updateDashboard() {
  let completed = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completed++;
    }
  }
  totalCount.textContent = tasks.length;
  completedCount.textContent = completed;
  pendingCount.textContent = tasks.length - completed;
}

// Build one task card (list item)
function createTaskCard(task) {
  const li = document.createElement("li");
  li.className = "task-card" + (task.completed ? " completed" : "");

  const info = document.createElement("div");

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.title;

  const meta = document.createElement("p");
  meta.className = "task-meta";
  meta.textContent = task.subject + " \u2022 " + task.type;

  const badge = document.createElement("span");
  badge.className = "badge " + (task.completed ? "badge-done" : "badge-pending");
  badge.textContent = task.completed ? "Completed" : "Pending";
  meta.appendChild(badge);

  info.appendChild(title);
  info.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.dataset.action = "toggle";
  toggleBtn.dataset.id = task.id;
  if (task.completed) {
    toggleBtn.className = "btn btn-undo";
    toggleBtn.textContent = "Mark Pending";
  } else {
    toggleBtn.className = "btn btn-complete";
    toggleBtn.textContent = "Mark Completed";
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-delete";
  deleteBtn.dataset.action = "delete";
  deleteBtn.dataset.id = task.id;
  deleteBtn.textContent = "Delete";

  actions.appendChild(toggleBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(info);
  li.appendChild(actions);
  return li;
}

// Redraw the task list and dashboard
function render() {
  taskList.innerHTML = "";

  // Pick which tasks to show based on the current filter
  const visibleTasks = tasks.filter(function (task) {
    if (currentFilter === "pending") {
      return !task.completed;
    } else if (currentFilter === "completed") {
      return task.completed;
    }
    return true;
  });

  visibleTasks.forEach(function (task) {
    taskList.appendChild(createTaskCard(task));
  });

  // Empty-state messages
  if (visibleTasks.length === 0) {
    if (tasks.length === 0) {
      emptyMessage.textContent = "No tasks yet. Add your first academic task above.";
    } else if (currentFilter === "pending") {
      emptyMessage.textContent = "No pending tasks. You're all caught up!";
    } else {
      emptyMessage.textContent = "No completed tasks yet.";
    }
  } else {
    emptyMessage.textContent = "";
  }

  updateDashboard();
}

// ---------- EVENT LISTENERS ----------
addBtn.addEventListener("click", addTask);

// Pressing Enter in a text box also adds the task
[titleInput, subjectInput].forEach(function (input) {
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      addTask();
    }
  });
});

// One listener handles every Complete/Delete button in the list
taskList.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "toggle") {
    toggleTask(id);
  } else if (button.dataset.action === "delete") {
    deleteTask(id);
  }
});

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    setFilter(btn.dataset.filter);
  });
});

// ---------- START ----------
render();