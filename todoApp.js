console.log("Todo App Loaded");
const form = document.getElementById("todo-form");
const taskList = document.getElementById("task-list")
const input = document.getElementById("tlist");

if(form){
    form.addEventListener("submit", function (e) {
        e.preventDefault(); //stop page refresh
        //const input = document.getElementById("tlist");
        const taskText = input.value.trim();

        if (!taskText){
            return;
        }

        const li = document.createElement("li");
        li.textContent = taskText;

        taskList.appendChild(li);
        input.value = "";
    });
}

// currently there is an issue with the add button not working as expected
// need to investigate and fix the problem