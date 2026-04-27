const input = document.getElementById("todoInput");
    const addBtn = document.getElementById("addBtn");
    const todoList = document.getElementById("todoList");

    // Add task event
    addBtn.addEventListener("click", function () {
      const task = input.value.trim();

      if (task === "") {
        alert("Please enter a task!");
        return;
      }

      const li = document.createElement("li");
      li.textContent = task;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      // Delete task event
      deleteBtn.addEventListener("click", function () {
        li.remove();
      });

      li.appendChild(deleteBtn);
      todoList.appendChild(li);

      input.value = "";
    });