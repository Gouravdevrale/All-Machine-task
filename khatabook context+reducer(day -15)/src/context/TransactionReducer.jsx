export const TransactionReducer = (state, action) => {

    switch (action.type) {
        case "SAVE_TRANSACTION":
            return {
                ...state,
                transactions: [action.payload, ...state.transactions]
            }
        case "REMOVE_TRANSACTION":
            return {
                ...state,
                transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
            }
        case "EDIT_TRANSACTION":
            return {
                ...state,
                edit: { transaction: action.payload, isEdit: true }
            }
        case "UPDATE_TRANSACTION":
            return {
                ...state,
                transactions: state.transactions.map(transaction => transaction.id === action.payload.id ? action.payload : transaction),
                edit: { transaction: {}, isEdit: false }
            }


        default:
            return state;
    }


}