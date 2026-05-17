import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Ttask } from "../Todos";

interface TodoType {
  value: Ttask[];
}

const initialState: TodoType = { value: [] };

const TodosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    Render_Todos: (state) => {
      state.value = JSON.parse(localStorage.getItem("todos") ?? "[]");
    },
    Add_Todo: (state, action: PayloadAction<Ttask>) => {
      state.value.push(action.payload);
      localStorage.setItem("todos", JSON.stringify(state.value));
    },
    Delete_Todo: (state, action: PayloadAction<string>) => {
      state.value = state.value.filter((todo) => todo.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(state.value));
    },
    Toggle_Todo: (state, action: PayloadAction<string | undefined>) => {
      state.value = state.value.map((todo) => {
        if (todo.id == action.payload) {
          return { ...todo, completed: !todo.completed };
        }

        return todo;
      });

      localStorage.setItem("todos", JSON.stringify(state.value));
    },
    Edit_Todo: (
      state,
      action: PayloadAction<{ id: string | undefined; updates: Ttask }>,
    ) => {
      state.value = state.value.map((todo) => {
        if (todo.id == action.payload.id) {
          return action.payload.updates;
        }
        return todo;
      });
      localStorage.setItem("todos", JSON.stringify(state.value));
    },
  },
});
export const { Render_Todos, Add_Todo, Delete_Todo, Toggle_Todo, Edit_Todo } =
  TodosSlice.actions;
export default TodosSlice.reducer;
