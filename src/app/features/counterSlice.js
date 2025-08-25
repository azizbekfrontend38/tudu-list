import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
  backup: [],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, { payload }) => {
      state.todos.push(payload);
      state.backup.push(payload);
    },
    removeTodo: (state, { payload }) => {
      state.todos = state.todos.filter((todo) => todo.id !== payload);
      state.backup = state.backup.filter((todo) => todo.id !== payload);
    },
    editTodo: (state, { payload }) => {
      state.todos = state.todos.map((todo) =>
        todo.id === payload.id
          ? { ...todo, title: payload.title, completed: payload.completed }
          : todo
      );
      state.backup = state.backup.map((todo) =>
        todo.id === payload.id
          ? { ...todo, title: payload.title, completed: payload.completed }
          : todo
      );
    },
    Filter: (state, { payload }) => {
      if (payload === "all") {
        state.todos = [...state.backup];
      } else if (payload === "active") {
        state.todos = state.backup.filter((t) => !t.completed);
      } else if (payload === "completed") {
        state.todos = state.backup.filter((t) => t.completed);
      }
    },
  },
});

export const { addTodo, removeTodo, editTodo, Filter } = todosSlice.actions;
export default todosSlice.reducer;
