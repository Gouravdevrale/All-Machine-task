import React from 'react'

const Loader = ({ loadingMessage = "Loading..." }) => {
    return (
        <div className='min-h-[90vh] flex items-center justify-center'>
            <h1 className="text-2xl font-bold text-gray-400">{loadingMessage}</h1>
        </div>
    )
}

export default Loader
