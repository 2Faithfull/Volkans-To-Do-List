
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");
const inputButton = document.getElementById("input-button");
const potionLiquid = document.getElementById("potion-liquid");

function saveTasks() {
  const tasks = [];
  listContainer.querySelectorAll("li").forEach(li => {
    const text = li.querySelector(".task-text")?.textContent || li.textContent;
    const completed = li.classList.contains("completed");
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task.text, task.completed));
  updateCounters();
}

function updateCounters() {
  const completedTasks = document.querySelectorAll(".completed").length;
  const totalTasks = document.querySelectorAll("li").length;
  const uncompletedTasks = totalTasks - completedTasks;
  completedCounter.textContent = completedTasks;
  uncompletedCounter.textContent = uncompletedTasks;
  updatePotion(completedTasks, totalTasks);
}

function updatePotion(completed, total) {
  if (total === 0) {
    potionLiquid.style.height = "0%";
    return;
  }
  const percentage = (completed / total) * 100;
  potionLiquid.style.height = percentage + "%";
}

function createTask(text, completed = false) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add("task-text");

  const editBtn = document.createElement("span");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  if (completed) li.classList.add("completed");

  checkbox.addEventListener("change", function () {
    li.classList.toggle("completed", checkbox.checked);
    updateCounters();
    saveTasks();
  });

  editBtn.addEventListener("click", function () {
    const update = prompt("Bearbeiten:", span.textContent);
    if (update !== null && update.trim() !== "") {
      span.textContent = update.trim();
      li.classList.remove("completed");
      checkbox.checked = false;
      updateCounters();
      saveTasks();
    }
  });

  deleteBtn.addEventListener("click", function () {
    if (confirm("Bist du dir sicher, dass du das löschen willst?")) {
      li.remove();
      updateCounters();
      saveTasks();
    }
  });

  listContainer.appendChild(li);
  updateCounters();
}

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Keine Aufgabe hinzugefügt!");
    return;
  }
  createTask(task, false);
  inputBox.value = "";
  saveTasks();
}

inputButton.addEventListener("click", addTask);
inputBox.addEventListener("keyup", e => { if (e.key === "Enter") addTask(); });

window.onload = loadTasks;

let timer;
let minutes = 25;
let seconds = 0;

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");

function updateTimerDisplay() {
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(seconds).padStart(2, "0");
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    if (seconds === 0) {
      if (minutes === 0) {
        clearInterval(timer);
        timer = null;
        alert("Zeit ist um!");
        return;
      }
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  minutes = 25;
  seconds = 0;
  updateTimerDisplay();
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

updateTimerDisplay();


const canvas = document.getElementById("leaves-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const leafImages = [
  "https://i.pinimg.com/originals/b0/f0/6b/b0f06bf5d66fb5b5923a71298903da35.gif",
  "https://png.pngtree.com/recommend-works/png-clipart/20250819/ourmid/pngtree-hand-drawn-yellow-leaf-doodle-for-fall-season-clipart-png-image_17041640.webp"
];
const loadedImages = [];

leafImages.forEach(src => {
  const img = new Image();
  img.src = src;
  loadedImages.push(img);
});

const leaves = [];
const leafCount = 25;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < leafCount; i++) {
  leaves.push({
    x: random(0, canvas.width),
    y: random(-canvas.height, 0),
    size: random(25, 45),
    speed: random(1, 2),
    drift: random(-1, 1),
    rotation: random(0, Math.PI * 2),
    rotationSpeed: random(-0.01, 0.01),
    img: loadedImages[Math.floor(Math.random() * loadedImages.length)]
  });
}

function drawLeaves() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  leaves.forEach(leaf => {
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.rotation);
    ctx.drawImage(leaf.img, -leaf.size / 2, -leaf.size / 2, leaf.size, leaf.size);
    ctx.restore();

    leaf.y += leaf.speed;
    leaf.x += leaf.drift;
    leaf.rotation += leaf.rotationSpeed;

    if (leaf.y > canvas.height) {
      leaf.y = -20;
      leaf.x = random(0, canvas.width);
    }
  });

  requestAnimationFrame(drawLeaves);
}
drawLeaves();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});



const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

