function addTask() {
    task = taskInput.value
    console.log(task);
    if (task == "") {
        alert("Please fill the required")
    }
    else // add todo list
    {
        let li = document.createElement('li') //created element
        li.innerHTML = `
       <div class="flex justify-between items-center gap-25"> 
       <img src="./download.png" width="40px">
       <span class="task-text">${task}</span>
       <button type="button" onclick ="editTask(this)">
       ✏️
       </button>
       <button type="button" onclick="deleteTask(this)">
       ❌
       </button>
       
       </div>
       `
        taskList.appendChild(li)
        taskInput.value=" "
    }
}

function editTask(button) {
  const container = button.parentNode;
  const taskSpan = container.querySelector(".task-text");
  const currentText = taskSpan.textContent;
  const newText = prompt("Enter", currentText);

  if (newText !== null && newText.trim() !== "") {
    taskSpan.textContent = newText.trim();
  }
}

function deleteTask(button)
{
  console.log(button);
  console.log(button.closest("li"));
  li =button.closest("li")
  li.remove()
}