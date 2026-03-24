import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loader from '../components/Loader'
import { loginUser } from '../features/auth/authSlice'

const Login = () => {

    const { user, isLoading, isError, message } = useSelector(state => state.auth)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    const { email, password } = formData

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(loginUser(formData))
    }





    useEffect(() => {
        if (user) {
            navigate("/")
        }

        if (isError && message) {
            toast.error(message, { position: "top-center" })
        }

    }, [user, isError, message])

    if (isLoading) {
        return (
            <Loader loadingMessage='Logging In...' />
        )
    }

    return (
        <div className='min-h-[90vh] p-8'>
            <h1 className='text-center font-bold text-2xl'>Login Here</h1>

            <form onSubmit={handleSubmit} className="my-4 rounded-md shadow-lg p-4 mt-6">
                <input name='email' value={email} onChange={handleChange} type="email" placeholder='Enter Email' className='border border-gray-300 p-2 rounded-md w-full my-2 placeholder:text-sm' />
                <input name='password' value={password} onChange={handleChange} type="password" placeholder='Enter Password' className='border border-gray-300 p-2 rounded-md w-full my-2 placeholder:text-sm' />
                <button className="bg-emerald-500 p-2 hover:bg-emerald-600 cursor-pointer w-full rounded-md text-white font-semibold mt-6">Login</button>
            </form>

        </div>
    )
}

export default Login
