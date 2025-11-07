import { useState } from "react";

import Form from "./Form";
import TodoList from "./TodoList";
import Footer from "./Footer";
export default function Todo() {
  const [todos, setTodos] = useState([]); //array of input ..we'll add the todo to todos array
  const completedTask = todos.filter((todo)=> todo.done).length
  const totalTask = todos.length
  return (
    <div>
     <Form todos={todos} setTodos={setTodos}/>
    <TodoList todos={todos} setTodos={setTodos}/>
    <Footer completedTask={completedTask} totalTask={totalTask}/>
    </div>
  );
}
