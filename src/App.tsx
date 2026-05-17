import "./App.css";
// import TodosProvider from "./context/TodosProvider";

import Todos from "./Todos";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <div className="w-full bg-gray-950 h-screen flex justify-center items-center">
        <Todos />
        <Toaster
          containerStyle={{
            top: 50,
            left: 20,
            bottom: 20,
            right: 20,
          }}
        />
      </div>
    </>
  );
}

export default App;
