import { useContext } from "react"
import Logo from "../assets/react.svg"
import TodoContext from "../context/TodoContext"

const Navbar = () => {

    const { todos } = useContext(TodoContext)

    return (
        <nav>
            <img className="logo" src={Logo} alt="" />
            <h1>Total : {todos.length}</h1>
        </nav>
    )
}


export default Navbar