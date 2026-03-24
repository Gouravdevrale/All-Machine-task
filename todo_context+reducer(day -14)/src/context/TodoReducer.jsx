export const todoReducer = (state, action) => {

    // if (action.type === "SAVE_TODO") {
    //     return {
    //         ...state,
    //         todos: [action.payload, ...state.todos]
    //     }
    // } else if (action.type === "DELETE_TODO") {
    //     return {
    //         ...state,
    //         todos: state.todos.filter(todo => todo.id !== action.payload)
    //     }
    // } else if (action.type === "EDIT_TODO") {
    //     return {
    //         ...state,
    //         edit: { todo: action.payload, isEdit: true }
    //     }
    // } else if (action.type === "UPDATE_TODO") {
    //     return {
    //         ...state,
    //         todos: state.todos.map(todo => todo.id === action.payload.id ? action.payload : todo),
    //         edit: { todo: {}, isEdit: false }
    //     }
    // }


    switch (action.type) {

        case "SAVE_TODO":
            return {
                ...state,
                todos: [action.payload, ...state.todos]
            }

        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter(todo => todo.id !== action.payload)
            }

        case "EDIT_TODO":
            return {
                ...state,
                edit: { todo: action.payload, isEdit: true }
            }

        case "UDPATE_TODO":
            return {
                ...state,
                todos: state.todos.map(todo => todo.id === action.payload.id ? action.payload : todo),
                edit: { todo: {}, isEdit: false }
            }

        default:
            return state
    }



}