import Navbar from "./components/navbar";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

function App() {
  const [todo, settodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);
 
  useEffect(() => {
    let tostring = localStorage.getItem("todos");
    if (tostring) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const saveTols = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };
  const toggleFinished = () => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    settodo(t[0].todo);
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveTols();
  };
  const handleDelete = (e, id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmDelete) return;

    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveTols();
  };

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }]);
    settodo("");
    console.log(todos);
    saveTols();
  };
  const handleChange = (e) => {
    settodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((items) => {
      return items.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].iscompleted = !newTodos[index].iscompleted;
    setTodos(newTodos);
    saveTols();
  };

  return (
    <>
      <Navbar />
      <div className="md:conatiner py-4  p-5 my-5 rounded-xl bg-violet-100 min-h-[80vh] w-[90vw] md:w-[50vw] mx-auto">
        <h1 className="text-center underline text-3xl font-lobster text-violet-900">
        ashTask - manage your tasks at one place
        </h1>
        <div className="addTodo flex flex-col gap-4">
          <h2 className="font-bold mt-3 mb-0 ">Add a Todo</h2>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="w-full rounded-full p-2 capitalize"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className="disabled:bg-violet-800 bg-violet-800 hover:bg-violet-950 text-white rounded-md px-3 py-1 text-sm font-bold "
          >
            Save
          </button>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            onChange={toggleFinished}
            checked={showFinished}
            id="show"
          />{" "}
          <label htmlFor="show" className="mx-3">
            Show finished
          </label>{" "}
        </div>

        <div className="h-[1px] bg-black opacity-15 w-1/2 mx-auto my-3"></div>

        <h1 className="text-xl font-bold my-4">Your Todos</h1>
        <div className="todos ">
          {todos.length === 0 && <div>No todos to display</div>}
          {todos.map((item) => {
            return (
              (showFinished || !item.iscompleted) && (
                <div
                  key={item.id}
                  className="todo flex justify-between w-full md:w-full bg-violet-50 px-3 py1 rounded-md font-sans my-3"
                >
                  <div className="gap-5 flex">
                    <input
                      onChange={handleCheckbox}
                      name={item.id}
                      type="checkbox"
                      checked={item.iscompleted}
                    />
                    <div
                      className={`capitalize break-words flex-wrap w-[50vw] md:w-[26vw] ${
                        item.iscompleted ? "line-through" : ""
                      }`}
                    >
                      {item.todo}
                    </div>
                  </div>
                  <div className="button flex h-full">
                    <button
                      onClick={(e) => {
                        handleEdit(e, item.id);
                      }}
                      className="bg-violet-800 hover:bg-violet-950 text-white rounded-md px-3 py-1 mx-1 text-sm font-bold"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                      className="bg-violet-800 hover:bg-violet-950 text-white rounded-md px-3 py-1 mx-1 text-sm font-bold"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
