import { createContext, useContext } from "react";
import { type Ttask } from "../Todos";
import type { actionType } from "../reducers/TodosReducer";
type TodosContext = {
  todosState: Ttask[];
  dispatch: React.Dispatch<actionType>;
};
export const todosContext = createContext<TodosContext | null>(null);

export const useTodos = () => {
  const value = useContext(todosContext);
  if (!value) {
    throw new Error("todos is null");
  }
  return value;
};
