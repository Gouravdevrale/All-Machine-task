import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const Dashboard = () => {

    const { transactions } = useContext(TransactionContext)

    const income = transactions.filter(transaction => transaction.amount > 0).reduce((a, c) => a + c.amount, 0)
    const expense = transactions.filter(transaction => transaction.amount < 0).reduce((a, c) => a + c.amount, 0)
    const balance = transactions.reduce((a, c) => a + c.amount, 0)


    return (
        <div className='my-8 grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className="p-4 rounded-md bg-emerald-500">
                <h2 className='text-white font-bold text-xl'>Income</h2>
                <h1 className='text-4xl font-black text-white'>{income}</h1>
            </div>
            <div className="p-4 rounded-md bg-red-500">
                <h2 className='text-white font-bold text-xl'>Expense</h2>
                <h1 className='text-4xl font-black text-white'>{expense}</h1>
            </div>
            <div className="p-4 rounded-md bg-yellow-500">
                <h2 className='text-white font-bold text-xl'>Balance</h2>
                <h1 className='text-4xl font-black text-white'>{balance}</h1>
            </div>
        </div>
    )
}

export default Dashboard
