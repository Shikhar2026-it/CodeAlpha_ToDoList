let taskForm = document.getElementById("task-form");
let taskInput = document.getElementById("task-input");
let taskList = document.getElementById("task-list");
let congratsMessage = document.getElementById("congratsMessage");

// ➡️ Task add karna
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let taskText = taskInput.value.trim();

  if (taskText !== "") {
    let li = document.createElement("li");
    li.textContent = taskText;

    // ✅ Click karne par task complete toggle hoga
    li.onclick = function () {
      li.classList.toggle("completed");
      checkAllTasks(); // har click ke baad check karo
    };

    taskList.appendChild(li);
    taskInput.value = "";
  }
});

// ➡️ Check karna ki sab complete hue ya nahi
function checkAllTasks() {
  let tasks = document.querySelectorAll("#task-list li");
  if (tasks.length === 0) return;

  let allCompleted = true;
  tasks.forEach(task => {
    if (!task.classList.contains("completed")) {
      allCompleted = false;
    }
  });

  if (allCompleted) {
    showCongrats();
  } else {
    congratsMessage.style.display = "none";
  }
}

// ➡️ Congratulations aur Party Popper
function showCongrats() {
  congratsMessage.style.display = "block";

  // Party popper effect 🎉
  for (let i = 0; i < 25; i++) {
    let confetti = document.createElement("div");
    confetti.innerHTML = "🎉";
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-50px";
    confetti.style.fontSize = "24px";
    confetti.style.animation = `fall ${2 + Math.random() * 3}s linear`;
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }
}
