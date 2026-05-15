(function attachTodoStore(globalScope) {
  function createTodo(text, id) {
    const label = String(text || "").trim();
    if (!label) return null;
    return {
      id: id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      text: label,
      completed: false
    };
  }

  function addTodo(todos, text, id) {
    const todo = createTodo(text, id);
    return todo ? [...todos, todo] : todos;
  }

  function toggleTodo(todos, id) {
    return todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
  }

  function deleteTodo(todos, id) {
    return todos.filter((todo) => todo.id !== id);
  }

  function filterTodos(todos, filter) {
    if (filter === "active") return todos.filter((todo) => !todo.completed);
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  }

  function loadTodos(storage, key) {
    try {
      const value = storage.getItem(key);
      return value ? JSON.parse(value) : [];
    } catch (_error) {
      return [];
    }
  }

  function saveTodos(storage, key, todos) {
    storage.setItem(key, JSON.stringify(todos));
  }

  const api = {
    addTodo,
    toggleTodo,
    deleteTodo,
    filterTodos,
    loadTodos,
    saveTodos
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.TodoStore = api;
})(typeof window !== "undefined" ? window : globalThis);

