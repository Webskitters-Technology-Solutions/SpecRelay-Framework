(function startTodoApp() {
  const storageKey = "specrelay.todo-example";
  const store = window.TodoStore;

  let todos = store.loadTodos(window.localStorage, storageKey);
  let filter = "all";

  const form = document.querySelector("#todo-form");
  const input = document.querySelector("#todo-input");
  const list = document.querySelector("#todo-list");
  const emptyState = document.querySelector("#empty-state");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];

  function persist() {
    store.saveTodos(window.localStorage, storageKey, todos);
  }

  function render() {
    const visibleTodos = store.filterTodos(todos, filter);
    list.innerHTML = "";

    emptyState.hidden = visibleTodos.length > 0;

    for (const todo of visibleTodos) {
      const item = document.createElement("li");
      item.className = `todo-item${todo.completed ? " completed" : ""}`;
      item.dataset.todoId = todo.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.setAttribute("aria-label", `Mark ${todo.text} complete`);
      checkbox.addEventListener("change", () => {
        todos = store.toggleTodo(todos, todo.id);
        persist();
        render();
      });

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.setAttribute("aria-label", `Delete ${todo.text}`);
      remove.addEventListener("click", () => {
        todos = store.deleteTodo(todos, todo.id);
        persist();
        render();
      });

      item.append(checkbox, text, remove);
      list.append(item);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    todos = store.addTodo(todos, input.value);
    input.value = "";
    persist();
    render();
  });

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      for (const option of filterButtons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      render();
    });
  }

  render();
})();

