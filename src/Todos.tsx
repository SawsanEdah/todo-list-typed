import { v4 as uuidv4 } from "uuid";
import { useEffect, useMemo, useState } from "react";

import DeleteModal from "./DeleteModal";
import Todo from "./Todo";
import EditModal from "./EditModal";
//import { useTodos } from "./context/TodosContext";
import { useAppDispatch, useAppSelector } from "./redux/Hooks";
import {
  Add_Todo,
  Delete_Todo,
  Edit_Todo,
  Render_Todos,
  Toggle_Todo,
} from "./redux/TodosSlice";
import toast from "react-hot-toast";

export type Ttask = {
  id: string | undefined;
  title: string;
  description: string;
  completed: boolean;
};

type initTodo = Omit<Ttask, "id">;

const Todos = () => {
  const todosStore = useAppSelector((state) => state.todos.value);

  const dispatchTodos = useAppDispatch();
  // const { todosState, dispatch } = useTodos();
  useEffect(() => {
    dispatchTodos(Render_Todos());
  }, [dispatchTodos]);
  const [todo, setTodo] = useState<initTodo>({
    title: "",
    description: "",
    completed: false,
  });

  const [filterdTodo, setfilterdTodo] = useState<
    "completed" | "uncompleted" | "all"
  >("all");
  const [selectedTodoId, setSelectedTodoId] = useState<string | undefined>(
    undefined,
  );
  const [selectedTodo, setSelectedTodo] = useState<Ttask | undefined>(
    undefined,
  );

  //****Modal State ****//
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);
  const [openEditeModal, setOpenEditeModal] = useState<boolean>(false);
  const isDisabled = todo.title.trim().length < 1;
  // Add new todo
  const handleAddTodo = (
    e?: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e?.preventDefault();

    const newTodo: Ttask = {
      id: uuidv4(),
      title: todo.title,
      description: todo.description,
      completed: false,
    };

    //dispatch({ type: "Add_Todo", payload: newTodo });
    dispatchTodos(Add_Todo(newTodo));
    toast("todo has been added successfully", {
      style: {
        border: "1px solid white",
        backgroundColor: "lightgreen",
        color: "white",
      },
    });
    setTodo({ title: "", description: "", completed: false });
  };

  // Delete todo with confirmation

  const DeleteModalOpen = (id: string | undefined) => {
    setSelectedTodoId(id);
    setOpenDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedTodoId) return;

    //dispatch({ type: "Delete_Todo", payload: selectedTodoId });
    dispatchTodos(Delete_Todo(selectedTodoId));
    toast("todo has been deleted successfully", {
      style: {
        border: "1px solid white",
        backgroundColor: "red",
        color: "white",
      },
    });
    setOpenDeleteModal(false);
  };
  // Edit todo with confirmation
  const EditModalOpen = (todo: Ttask) => {
    setSelectedTodo(todo);
    setOpenEditeModal(true);
  };

  // Check todo
  const handleCheckTodo = (id: string | undefined) => {
    //dispatch({ type: "Toggle_Todo", payload: id });
    dispatchTodos(Toggle_Todo(id));
    toast("todo has been changed successfully", {
      style: {
        border: "1px solid white",
        backgroundColor: "green",
        color: "white",
      },
    });
  };

  /* update todo */
  const handleConfirmUpdate = (todo: Ttask) => {
    //dispatch({ type: "Edit_Todo", payload: { id: todo.id, updates: todo } });
    dispatchTodos(Edit_Todo({ id: todo.id, updates: todo }));
    toast("todo has been updated successfully", {
      style: {
        border: "1px solid white",
        backgroundColor: "lightblue",
        color: "white",
      },
    });
    setOpenEditeModal(false);
  };

  const completedTodos = useMemo(() => {
    return todosStore.filter((t) => t.completed);
  }, [todosStore]);

  const uncompletedTodos = useMemo(() => {
    return todosStore.filter((t) => !t.completed);
  }, [todosStore]);

  let renderdTodos: Ttask[] = [];

  switch (filterdTodo) {
    case "completed":
      renderdTodos = completedTodos;
      break;
    case "uncompleted":
      renderdTodos = uncompletedTodos;
      break;
    default:
      renderdTodos = todosStore;
  }

  const todosList = renderdTodos.map((todo, key) => (
    <Todo
      key={key}
      todo={todo}
      DeleteModalOpen={DeleteModalOpen}
      handleCheckTodo={handleCheckTodo}
      EditModalOpen={EditModalOpen}
    />
  ));

  return (
    <>
      <div className="lg:w-md sm:w-75 h-fit bg-white text-center p-2">
        <DeleteModal
          isOpen={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          handleConfirmDelete={handleConfirmDelete}
        />
        <EditModal
          key={selectedTodo?.id}
          isOpen={openEditeModal}
          onClose={() => setOpenEditeModal(false)}
          handleConfirmUpdate={handleConfirmUpdate}
          selectedTodo={selectedTodo}
        />
        <h1 className="text-7xl font-bold">مهامي</h1>
        <hr className="text-gray-400 mx-auto w-96" />

        {/* Button Group */}
        <div className="my-5">
          <button
            onClick={() => {
              setfilterdTodo("uncompleted");
            }}
            className="first:rounded-l-md bg-white text-gray-500 border-2 border-gray-500 p-1 hover:bg-slate-700 hover:text-white focus:bg-red-300 focus:text-gray-100"
          >
            غير المنجزة
          </button>
          <button
            onClick={() => setfilterdTodo("completed")}
            className="bg-white text-gray-500 border-2 border-gray-500 p-1 hover:bg-slate-700 hover:text-white focus:bg-red-300 focus:text-gray-100"
          >
            المنجزة
          </button>
          <button
            onClick={() => {
              setfilterdTodo("all");
            }}
            className="last:rounded-r-md bg-white text-gray-500 border-2 border-gray-500 p-1 hover:bg-slate-700 hover:text-white focus:bg-red-300 focus:text-gray-100"
          >
            الكل
          </button>
        </div>

        {/* Todos List */}
        <div className="my-5 space-y-4">{todosList}</div>

        {/* Add Todo */}
        <div className="flex items-center w-full max-w-2xl mx-auto">
          <button
            disabled={isDisabled}
            onClick={handleAddTodo}
            className={
              isDisabled
                ? "w-1/4 h-12 bg-gray-400  text-gray-600 cursor-not-allowed rounded-l-md flex items-center justify-center"
                : "w-1/4 h-12 bg-fuchsia-900 cursor-pointer hover:bg-fuchsia-700 text-white rounded-l-md flex items-center justify-center"
            }
          >
            إضافة
          </button>
          <input
            type="text"
            value={todo.title ?? ""}
            onChange={(e) => setTodo({ ...todo, title: e.target.value })}
            className="w-3/4 h-12 border border-gray-400 px-4 rounded-r-md focus:outline-none"
            placeholder="عنوان المهمة"
          />
        </div>
      </div>
    </>
  );
};

export default Todos;
