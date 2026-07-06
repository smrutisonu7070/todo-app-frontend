import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000";

function App() {

  const [title, setTitle] = useState("");

  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {

    const res = await axios.get(`${API}/todos`);

    setTodos(res.data);

  };

  useEffect(() => {

    loadTodos();

  }, []);

  const addTodo = async () => {

    if (!title) return;

    await axios.post(`${API}/todos`, {

      title

    });

    setTitle("");

    loadTodos();

  };

  const deleteTodo = async (id) => {

    await axios.delete(`${API}/todos/${id}`);

    loadTodos();

  };

  return (

    <div className="container">

      <h1>Todo App</h1>

      <input

        value={title}

        onChange={(e) => setTitle(e.target.value)}

        placeholder="Enter Todo"

      />

      <button onClick={addTodo}>Add</button>

      <ul>

        {todos.map((todo) => (

          <li key={todo._id}>

            {todo.title}

            <button

              onClick={() => deleteTodo(todo._id)}

            >

              Delete

            </button>

          </li>

        ))}

      </ul>

    </div>

  );

}

export default App;