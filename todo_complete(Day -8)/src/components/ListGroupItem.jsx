import React from 'react'

const ListGroupItem = ({ todo, removeTodo, editTodo }) => {


    return (
        <li className="list-group-item">
            <p>#id:{todo.id}</p>
            <h1>{todo.text}</h1>
            <span>
                <button onClick={() => editTodo(todo)} className="edit-btn">Edit</button>
                <button onClick={() => removeTodo(todo.id)} className="delete-btn">Delete</button>
            </span>
        </li>
    )
}

export default ListGroupItem
