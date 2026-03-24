import React, { useContext, useEffect, useState } from 'react'
import TransactionContext from '../context/TransactionContext'

const Form = () => {

    const { edit, dispatch } = useContext(TransactionContext)


    const [amount, setAmount] = useState("")
    const [text, setText] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault()

        !edit.isEdit ?
            // Save Transaction
            dispatch({
                type: "SAVE_TRANSACTION",
                payload: { id: crypto.randomUUID(), amount: +amount, text }
            }) :
            // Update Transaction
            dispatch({
                type: "UPDATE_TRANSACTION",
                payload: { id: edit.transaction.id, amount: +amount, text }
            })

        setText("")
        setAmount("")
    }



    useEffect(() => {
        setText(edit.transaction.text)
        setAmount(edit.transaction.amount)
    }, [edit])


    return (
        <form onSubmit={handleSubmit}>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder='Enter Amount' className='border border-gray-300 rounded-md p-2 w-full placeholder:text-sm' />
            <textarea value={text} onChange={(e) => setText(e.target.value)} className='border border-gray-300 rounded-md p-2 w-full placeholder:text-sm my-2' placeholder='Enter Transaction Detail'></textarea>
            <button className='bg-green-500 hover:bg-green-600 cursor-pointer text-white p-2 w-full rounded-md font-bold'>Save Transaction</button>
        </form>
    )
}

export default Form
