import { useState } from "react";
import styles from "./form.module.css"

export default function Form({todos,setTodos}){

    function handleSubmit(e) {
        e.preventDefault(); //to prevent submit button from refresh
        setTodos([...todos, todo]); //using (...) spread operator to save the previous elements in array and then add new one
        setTodo({name:"", done:false}); // to empty the input area after pression the button add
    }
    const [todo, setTodo] = useState({name:"", done:false} );
    return (
    
     <form className={styles.todoform} onSubmit={handleSubmit}>
        <div className={styles.modernContainer}>
            <input className={styles.modernInput}
          onChange={(e) => setTodo({name: e.target.value , done:false})}
          value={todo.name}
          type="text"
          placeholder="Enter the task"
        />
        <button className={styles.modernButton} type="submit">Add</button>
        </div>
      </form>
    )
}
