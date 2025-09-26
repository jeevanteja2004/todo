const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");


let todos = JSON.parse(localStorage.getItem("todos")) || [];


function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => {
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}


addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ text, completed: false });
  input.value = "";
  saveTodos();
  renderTodos();
});


renderTodos();
