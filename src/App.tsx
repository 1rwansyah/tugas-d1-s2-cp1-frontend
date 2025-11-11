import './App.css'
import Counter, { Counterprofile } from "./components/Counter"
import Button from "./components/Button"
import { useState } from 'react';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const [counter, setcounter] = useState(0);

  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Belajar React", completed: false },
    { id: 2, text: "Mengerjakan proyek", completed: true },
  ]);


  const toggleCompleted = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <>
      <Counter text={counter}/>
      <Button 
        text="add" 
        eventonClick={() => setcounter(counter +1)}
      />

      {counter > 10 ? (
        <Counterprofile text="hore udh lebih dari sepuluh"/>
      ) : ( 
        <Counterprofile text="belum lewat dari sepuluh"/>
      )}

      <h2>To-do List</h2>
      <ul>
        {todos.map(todo => (
          <li 
            key={todo.id} 
            onClick={() => toggleCompleted(todo.id)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "gray" : "black",
              cursor: "pointer" 
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
