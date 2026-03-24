import { useState } from "react"
import Form from "./components/Form"
import ListGroup from "./components/ListGroup"
import Navbar from "./components/Navbar"

function App() {

  const [todos, setTodos] = useState([])
  const [edit, setEdit] = useState({
    todo: {},
    isEdit: false
  })


  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }


  const addTodo = (newTodo) => {
    setTodos([newTodo, ...todos])
  }


  const editTodo = (todo) => {
    setEdit({
      todo: todo,
      isEdit: true
    })
  }


  const updateTodo = (updatedTodo) => {
    // setTodos(todos.map(todo => {
    //   if (todo.id === updatedTodo.id) {
    //     return updatedTodo
    //   } else {
    //     return todo
    //   }
    // }))

    setTodos(todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo))
    setEdit({ todo: {}, isEdit: false })

  }


  return (
    <>
      <Navbar todos={todos} />
      <div className="container">
        <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo} />
        <ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo} />
      </div >
    </>
  )
}


export default App