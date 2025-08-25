import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  editTodo,
  removeTodo,
  Filter,
} from "./app/features/counterSlice.js";
import { useState } from "react";

export default function App() {
  // ✅ BU QATOR SHART: 'todos' ni shu yerda e’lon qiling
  const todos = useSelector((state) => state.todos?.todos ?? []);

  const dispatch = useDispatch();
  const [_title, setTitle] = useState("");
  const [_completed, setCompleted] = useState(false);
  const [id, setId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const completed = formData.get("completed") != null;

    if (id) {
      dispatch(editTodo({ id, title, completed }));
      setTitle("");
      setCompleted(false);
      setId(null);
      e.target.reset();
    } else {
      dispatch(addTodo({ id: Math.random(), title, completed }));
      e.target.reset();
    }
    setTitle("");
  }

  function handleEdit(todo) {
    setCompleted(todo.completed);
    setTitle(todo.title);
    setId(todo.id);
  }

  return (
    <div className="todo-container">
      <h1>ToDo List Crud</h1>

      <form className="todo-form" onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            value={_title}
            onChange={(e) => setTitle(e.target.value)}
            name="title"
            type="text"
          />
        </div>
        <div>
          <label>Completed</label>
          <input
            name="completed"
            checked={_completed}
            onChange={(e) => setCompleted(e.target.checked)}
            type="checkbox"
          />
          <br />
          <button type="submit">{id ? "Update" : "Add"}</button>
        </div>
      </form>

      <div className="todo-filters">
        <button onClick={() => dispatch(Filter("all"))}>All</button>
        <button onClick={() => dispatch(Filter("active"))}>Active</button>
        <button onClick={() => dispatch(Filter("completed"))}>Completed</button>
      </div>

      <h2>{todos.length}</h2>

      <ul>
        {todos &&
          todos.map((todo) => {
            return (
              <li key={todo.id}>
                <h4 style={{ opacity: todo.completed ? "0.3" : "1" }}>
                  {todo.title}
                  <button onClick={() => dispatch(removeTodo(todo.id))}>
                    delete
                  </button>
                  <button onClick={() => handleEdit(todo)}>edit</button>
                </h4>
              </li>
            );
          })}
      </ul>
    </div>
  );
}
