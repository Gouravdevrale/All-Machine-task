import { useContext, useEffect, useState } from "react"
import TodoContext from "../context/TodoContext"

const Form = () => {

    const { dispatch, edit } = useContext(TodoContext)

    const [text, setText] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!edit.isEdit) {
            dispatch({
                type: "SAVE_TODO",
                payload: {
                    id: crypto.randomUUID(),
                    text: text
                }
            })
        } else {
            dispatch({
                type: "UPDATE_TODO",
                payload: { id: edit.todo.id, text }
            })
        }

        setText("")
    }


    useEffect(() => {
        setText(edit.todo.text)
    }, [edit])




    return (
        <form onSubmit={handleSubmit}>
            <input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder="Enter Any Text" required />
            <button type="submit">Submit</button>
        </form>
    )
}

export default Form