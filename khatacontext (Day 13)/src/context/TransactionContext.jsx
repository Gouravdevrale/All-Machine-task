import { createContext, useState } from "react";

const TransactionContext = createContext()

export const TransactionProvider = ({ children }) => {


    const [transactions, setTransactions] = useState([
        {
            id: 1,
            amount: 10000,
            text: "Salary"
        },
        {
            id: 2,
            amount: -5000,
            text: "Rent"
        },
        {
            id: 3,
            amount: 50000,
            text: "Freelance"
        }
    ])

    const [edit, setEdit] = useState({ transaction: {}, isEdit: false })


    // Add Transaction
    const addTransaction = (transaction) => {
        setTransactions([transaction, ...transactions])
    }

    // Remove Transaction
    const removeTransaction = (id) => {
        setTransactions(transactions.filter(transaction => transaction.id !== id))
    }

    // Edit Transaction
    const editTransaction = (transaction) => {
        setEdit({ transaction: transaction, isEdit: true })
    }

    // Updte Transaction
    const updateTransaction = (updatedTransaction) => {
        setTransactions(transactions.map(transaction => transaction.id === updatedTransaction.id ? updatedTransaction : transaction))
        setEdit({ transaction: {}, isEdit: false })
    }



    return (
        <TransactionContext.Provider value={{ transactions, edit, addTransaction, removeTransaction, editTransaction, updateTransaction }}>
            {children}
        </TransactionContext.Provider>
    )
}

export default TransactionContext