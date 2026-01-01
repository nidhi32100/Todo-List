import React from 'react'
import TodoItem from "../mycomponents/TodoItem";
const Todos = (props) => {
  let myStyle={
    minHeight:"70vh",
    margin:"40px auto"
  }
  return (
    <div className="container my-3">
        <h3 className=" my-3">Todos List</h3>
        {props.todos.length===0? "No Todos to display":
        props.todos.map((todo)=>{
           return(<TodoItem key={todo.sno}  todo={todo} onDelete={props.onDelete}/>
            
           )
           
        })
          }
    </div>
  )
}

export default Todos
