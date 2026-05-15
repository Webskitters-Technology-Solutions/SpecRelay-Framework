const { expect } = require("chai");
const {
  addTodo,
  toggleTodo,
  deleteTodo,
  filterTodos,
  loadTodos,
  saveTodos
} = require("../../src/todoStore");

describe("todoStore", () => {
  it("does not add blank todos", () => {
    expect(addTodo([], "   ")).to.deep.equal([]);
  });

  it("adds trimmed todos", () => {
    expect(addTodo([], "  Ship specs  ", "todo-1")).to.deep.equal([
      { id: "todo-1", text: "Ship specs", completed: false }
    ]);
  });

  it("toggles completion", () => {
    const todos = [{ id: "todo-1", text: "Ship specs", completed: false }];
    expect(toggleTodo(todos, "todo-1")[0].completed).to.equal(true);
  });

  it("deletes todos", () => {
    const todos = [{ id: "todo-1", text: "Ship specs", completed: false }];
    expect(deleteTodo(todos, "todo-1")).to.deep.equal([]);
  });

  it("filters active and completed todos", () => {
    const todos = [
      { id: "todo-1", text: "Active", completed: false },
      { id: "todo-2", text: "Done", completed: true }
    ];

    expect(filterTodos(todos, "active")).to.have.length(1);
    expect(filterTodos(todos, "completed")).to.have.length(1);
    expect(filterTodos(todos, "all")).to.have.length(2);
  });

  it("loads and saves todos", () => {
    const storage = new Map();
    const adapter = {
      getItem: (key) => storage.get(key),
      setItem: (key, value) => storage.set(key, value)
    };
    const todos = [{ id: "todo-1", text: "Persist", completed: false }];

    saveTodos(adapter, "todos", todos);

    expect(loadTodos(adapter, "todos")).to.deep.equal(todos);
  });
});

