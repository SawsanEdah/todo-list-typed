import type { Ttask } from "../Todos";

type todoId = string | undefined;

type AddTodoAction = { type: "Add_Todo"; payload: Ttask };
type DeleteTodoAction = { type: "Delete_Todo"; payload: todoId };
type EditTodoAction = {
  type: "Edit_Todo";
  payload: { id: todoId; updates: Ttask };
};
type ToggleTodoAction = { type: "Toggle_Todo"; payload: todoId };

export type actionType =
  | AddTodoAction
  | DeleteTodoAction
  | EditTodoAction
  | ToggleTodoAction;
export const TodosReducer = (state: Ttask[], action: actionType): Ttask[] => {
  switch (action.type) {
    case "Add_Todo":
      return [...state, action.payload];
    case "Delete_Todo": {
      const filterdtodos = state.filter((todo) => {
        return todo.id !== action.payload;
      });
      return filterdtodos;
    }
    case "Toggle_Todo": {
      const checkedTodos = state.map((todo) => {
        if (todo.id == action.payload) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      });
      return checkedTodos;
    }
    case "Edit_Todo": {
      const updatedTodos = state.map((todo) => {
        if (todo.id == action.payload.id) {
          return action.payload.updates;
        }
        return todo;
      });
      return updatedTodos;
    }
    default:
      return state;
  }
};
