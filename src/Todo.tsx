import { TrashIcon } from "@heroicons/react/24/solid";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/16/solid";

type Ttask = {
  id: string | undefined;
  title: string;
  description: string;
  completed: boolean;
};

type TtodoProps = {
  todo: Ttask;
  DeleteModalOpen: (id: string | undefined) => void;
  EditModalOpen: (todo: Ttask) => void;
  handleCheckTodo: (id: string | undefined) => void;
};
const Todo = ({
  todo,
  DeleteModalOpen,
  EditModalOpen,
  handleCheckTodo,
}: TtodoProps) => {
  return (
    <>
      <div className="flex justify-between items-center bg-blue-950 border-2 border-gray-300 rounded-md p-4">
        <div className="flex space-x-1.5 rounded-l-md rounded-r-md cursor-pointer">
          <div className="w-10 h-10 bg-lime-50 border-2 border-red-600 rounded-full flex justify-center items-center">
            <TrashIcon
              onClick={() => DeleteModalOpen(todo.id)}
              className="size-6 text-red-600"
              aria-hidden="true"
            />
          </div>
          <div className="w-10 h-10 bg-lime-50 border-2 border-blue-600 rounded-full flex justify-center items-center">
            <PencilSquareIcon
              onClick={() => EditModalOpen(todo)}
              className="size-6 text-blue-600"
            />
          </div>
          <div
            className={
              todo.completed
                ? "w-10 h-10 bg-green-600 border-2 border-lime-50 rounded-full flex justify-center items-center"
                : "w-10 h-10 bg-lime-50 border-2 border-green-600 rounded-full flex justify-center items-center"
            }
          >
            <CheckIcon
              onClick={() => handleCheckTodo(todo.id)}
              className={
                todo.completed ? "size-6 text-white" : "size-6 text-green-600"
              }
            />
          </div>
        </div>
        <div className=" text-white flex flex-col items-end">
          <h3 className="text-2xl "> {todo?.title}</h3>
          <p>{todo?.description} </p>
        </div>
      </div>
    </>
  );
};

export default Todo;
