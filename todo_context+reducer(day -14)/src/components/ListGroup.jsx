import { useContext } from "react"
import ListGroupItem from "./ListGroupItem"
import TodoContext from "../context/TodoContext"

const ListGroup = () => {

    const { todos } = useContext(TodoContext)

    if (todos.length === 0) {
        return (
            <p style={{ textAlign: 'center' }}>No Todos Yet</p>
        )
    }


    return (
        <ul className="list-group">
            {
                todos.map(todo => {
                    return <ListGroupItem key={todo.id} todo={todo} />
                })
            }
        </ul>
    )
}


export default ListGroup