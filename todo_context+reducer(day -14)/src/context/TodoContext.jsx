import { createContext, useReducer, useState } from "react";
import { todoReducer } from "./TodoReducer";

const TodoContext = createContext()


export const TodoProvider = ({ children }) => {

    const initialState = {
        todos: [{ id: 1, text: "I am From Reducer" }],
        edit: {
            todo: {},
            isEdit: false
        }
    }




    const [state, dispatch] = useReducer(todoReducer, initialState)




    return (
        <TodoContext.Provider value={{ ...state, dispatch }}>
            {children}
        </TodoContext.Provider>
    )

}


export default TodoContext