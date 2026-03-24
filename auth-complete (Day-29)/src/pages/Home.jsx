import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Home = () => {


    const { user } = useSelector(state => state.auth)

    const navigate = useNavigate()


    useEffect(() => {
        if (!user) {
            navigate("/login")
        }
    }, [user])


    return (
        <div className="min-h-screen p-8">
            <h1 className="text-center text-xl font-bold">Welcome {user?.name}</h1>
        </div>
    )
}

export default Home
