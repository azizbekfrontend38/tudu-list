import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo, editTodo } from "./app/features/counterSlice";
import { useState } from "react";

function App() {
  const [_title, setTitle] = useState("");
  const [_compeleted, setCompeleted] = useState("");
  const { todos } = useSelector((store) => store.todos);
  const dispatch = useDispatch();

  const handelEdit = (todo) => {
    setTitle(todo.title);
    setCompeleted(todo.compeleted);
  };

  const handelSabmit = (e) => {
    e.preventDefault();
    const forData = new FormData(e.target);
    const title = forData.get("title");
    const compeleted = forData.get("compeleted") == null;
    e.target.reset();
    if (_title && _compeleted) {
      dispatch(
        addTodo({
          title: _title,
          compeleted: _compeleted,
        })
      );
    } else {
      dispatch(
        addTodo({
          id: Math.random(),
          title,
          compeleted,
        })
      );
    }
  };
  return (
    <div>
      <h1>Todo list Crud</h1>
      <form onSubmit={handelSabmit}>
        <div>
          <label>Title</label>
          <input defaultValue={_title} name="title" type="text" />
        </div>
        <div>
          <label>Compeleted</label>
          <input
            defaultChecked={_compeleted}
            name="compeleted"
            type="checkbox"
          />
        </div>
        <button>Add todo</button>
      </form>
      <ul>
        {todos &&
          todos.map((todo) => {
            return (
              <li key={todo.id}>
                <h4 style={{ opacity: todo.compeleted && "0.1" }}>
                  {todo.title}
                  <button onClick={() => dispatch(removeTodo(todo.id))}>
                    delet
                  </button>
                  <button onClick={() => handelEdit(todo)}>edit</button>
                </h4>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

export default App;
