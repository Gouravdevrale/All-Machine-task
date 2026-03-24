import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const ListItem = ({ transaction }) => {

    const { dispatch } = useContext(TransactionContext)


    return (
        <li className='my-2 relative border border-gray-300 p-4 rounded-md'>
            <p className='text-sm text-gray-500 my-2'>Transaction id : {transaction.id}</p>
            <h2 className='text-2xl font-bold'>{transaction.text}</h2>
            <h1 className='text-4xl font-black my-2'>{transaction.amount}</h1>
            <div className='absolute bottom-4 right-4'>
                <button onClick={() => dispatch({ type: "EDIT_TRANSACTION", payload: transaction })} className='bg-yellow-500 mx-1 rounded-md text-sm hover:bg-yellow-600 cursor-pointer text-white font-semibold p-2'>Edit</button>
                <button onClick={() => dispatch({ type: "REMOVE_TRANSACTION", payload: transaction.id })} className='bg-red-500 hover:bg-red-600 rounded-md text-sm cursor-pointer text-white font-semibold p-2'>Delete</button>
            </div>
        </li>
    )
}

export default ListItem
