import { useEffect, useState } from "react"

const Form = ({ addTodo, edit, updateTodo }) => {

    const [text, setText] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!edit.isEdit) {
            addTodo({
                id: crypto.randomUUID(),
                text: text
            })
        } else {
            updateTodo({
                id: edit.todo.id,
                text: text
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