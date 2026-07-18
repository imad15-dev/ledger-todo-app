// Ledger — a minimal daily task list with localStorage persistence

const STORAGE_KEY = "ledger.tasks";

const taskListEl = document.getElementById("taskList");
const entryForm = document.getElementById("entryForm");
const taskInput = document.getElementById("taskInput");
const emptyState = document.getElementById("emptyState");
const tallyText = document.getElementById("tallyText");
const nextIndexEl = document.getElementById("nextIndex");
const clearDoneBtn = document.getElementById("clearDone");
const todayEl = document.getElementById("today");

/** @type {{id: string, text: string, done: boolean}[]} */
let tasks = [];

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to load tasks from storage:", err);
    tasks = [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks to storage:", err);
  }
}

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

function render() {
  taskListEl.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.classList.add("visible");
  } else {
    emptyState.classList.remove("visible");
  }

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");
    li.dataset.id = task.id;

    const index = document.createElement("span");
    index.className = "task-index";
    index.textContent = formatIndex(i + 1);

    const checkbox = document.createElement("button");
    checkbox.className = "task-checkbox" + (task.done ? " checked" : "");
    checkbox.setAttribute("aria-label", task.done ? "Mark as not done" : "Mark as done");
    checkbox.addEventListener("click", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "task-delete";
    deleteBtn.textContent = "remove";
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(index, checkbox, text, deleteBtn);
    taskListEl.appendChild(li);
  });

  nextIndexEl.textContent = formatIndex(tasks.length + 1);
  updateTally();
}

function updateTally() {
  const doneCount = tasks.filter((t) => t.done).length;
  const openCount = tasks.length - doneCount;
  tallyText.textContent = `${openCount} open · ${doneCount} done`;
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    text: trimmed,
    done: false,
  });

  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  render();
}

function setToday() {
  const options = { weekday: "long", month: "short", day: "numeric" };
  todayEl.textContent = new Date().toLocaleDateString("en-US", options);
}

entryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

clearDoneBtn.addEventListener("click", clearCompleted);

// Init
setToday();
loadTasks();
render();
