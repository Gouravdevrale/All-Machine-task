import React from 'react'

const Loader = ({ message = "Loading..." }) => {
    return (
        <div className="min-h-[80vh] p-8 flex items-center justify-center">
            <h1 className="text-center font-bold text-2xl uppercase text-gray-400">{message}</h1>
        </div>
    )
}

export default Loader
