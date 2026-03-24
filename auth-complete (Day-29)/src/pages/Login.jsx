import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import { toast } from 'react-toastify'
import { loginUser } from '../features/auth/authSlice'

const Login = () => {


    const { user, isLoading, isSuccess, isError, message } = useSelector(state => state.auth)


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

    const navigate = useNavigate()
    const dispatch = useDispatch()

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
            <Loader message='Logging In User...' />
        )
    }



    return (
        <div className="min-h-screen p-8">
            <h1 className="text-center font-bold text-2xl uppercase">LOGIN</h1>
            <div className="p-4 rounded-md border border-gray-400 my-4">
                <form onSubmit={handleSubmit}>
                    <input name='email' value={email} onChange={handleChange} type="email" placeholder='Enter Your Email' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <input name='password' value={password} onChange={handleChange} type="password" placeholder='Enter Your Password' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <button className='my-2 w-full bg-emerald-500 hover:bg-emerald-600 cursor-pointer rounded-md p-2 text-white font-bold'>Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login
