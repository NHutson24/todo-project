console.log("Todo App Loaded");

// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form"); // Get the form element    
  const taskList = document.getElementById("task-list"); // Get the task list element
  const input = document.getElementById("tlist"); // Get the input element

  form.addEventListener("submit", function (e) { // Listen for form submission
    e.preventDefault(); // Prevent page reload

    const taskText = input.value.trim(); 
    if (!taskText) return;

    const li = document.createElement("li"); // Create a new list item
    
    const checkbox = document.createElement("input"); // Create a checkbox
    checkbox.type = "checkbox";
    
    const span = document.createElement("span"); // Create a span for task text
    span.textContent = taskText;

    checkbox.addEventListener("change", () => { // Listen for checkbox changes
        li.classList.toggle("completed", checkbox.checked);
    });

    const deleteBtn = document.createElement("button"); // Create a delete button
    deleteBtn.classList.add("delete-btn");

    deleteBtn.innerHTML = `<i class="fa-regular fa-trash-can"></i>`;

    deleteBtn.addEventListener("click", () => { // Listen for delete button clicks
        li.remove();
    });


    li.appendChild(checkbox); 
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li); 
    input.value = ""; 
  });
});

