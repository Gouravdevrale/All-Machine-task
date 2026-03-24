import React, { useContext } from 'react'
import TodoContext from '../context/TodoContext'

const ListGroupItem = ({ todo }) => {

    const { dispatch } = useContext(TodoContext)

    return (
        <li className="list-group-item">
            <p>#id:{todo.id}</p>
            <h1>{todo.text}</h1>
            <span>
                <button onClick={() => dispatch({ type: "EDIT_TODO", payload: todo })} className="edit-btn">Edit</button>
                <button onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })} className="delete-btn">Delete</button>
            </span>
        </li>
    )
}

export default ListGroupItem
