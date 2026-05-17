import { todosContext } from "./TodosContext";
import { type Ttask } from "../Todos";
import { useReducer, type ReactNode } from "react";
import { TodosReducer } from "../reducers/TodosReducer";
type TodosProvider = {
  children: ReactNode;
};

type TinitState = Ttask[];
const initState: TinitState = [];
const TodosProvider = ({ children }: TodosProvider) => {
  const [todosState, dispatch] = useReducer(TodosReducer, initState);
  // const [todos, setTodos] = useState<Ttask[]>([]);
  return (
    <todosContext.Provider value={{ todosState, dispatch }}>
      {children}
    </todosContext.Provider>
  );
};

export default TodosProvider;
