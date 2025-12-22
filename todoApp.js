console.log("Todo App Loaded");

// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form"); // Get the form element    
  const taskList = document.getElementById("task-list"); // Get the task list element
  const input = document.getElementById("tlist"); // Get the input element
  const errorMsg = document.getElementById("error");
  
  
  function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  }

  function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function updateStorage() {
    const tasks = [];
    document.querySelectorAll("#task-list li").forEach(li => {
      tasks.push({
        text: li.querySelector("span").textContent,
        completed: li.querySelector("input").checked
      });
    });
    saveTasks(tasks);
  }

  function createTask(text, completed = false) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    const span = document.createElement("span");
    span.textContent = text;

    if (completed) li.classList.add("completed");

    checkbox.addEventListener("change", () => {
      li.classList.toggle("completed", checkbox.checked);
      updateStorage();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      li.remove();
      updateStorage();
    });

    li.append(checkbox, span, deleteBtn);
    document.getElementById("task-list").appendChild(li);

  }

  const tasks = getTasks();
  tasks.forEach(task => createTask(task.text, task.completed));


  form.addEventListener("submit", function (e) { // Listen for form submission
    e.preventDefault(); // Prevent page reload

    const taskText = input.value.trim(); 
    if (!taskText){
      input.classList.add("input-error", "shake");
      errorMsg.textContent = "Please enter a task";
      errorMsg.style.display = "block";

      setTimeout(() => { // removes class after 300 ms so the class can be added again
        input.classList.remove("shake");
      }, 300);

      return;
    }

    createTask(taskText);
    updateStorage();

    input.value = ""; 
  });

  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    errorMsg.textContent = "";
  });

});

