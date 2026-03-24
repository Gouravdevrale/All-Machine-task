import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import { toast } from 'react-toastify'
import { registerUser } from '../features/auth/authSlice'

const Register = () => {

    const { user, isLoading, isSuccess, isError, message } = useSelector(state => state.auth)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password2: ""
    })

    const { name, email, password, password2 } = formData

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

        if (password !== password2) {
            toast.warning('Passwords Not Match!')
        } else {
            dispatch(registerUser(formData))
        }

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
            <Loader message='Creating Account...' />
        )
    }


    return (
        <div className="min-h-screen p-8">
            <h1 className="text-center font-bold text-2xl uppercase">Register</h1>
            <div className="p-4 rounded-md border border-gray-400 my-4">
                <form onSubmit={handleSubmit}>
                    <input name='name' value={name} onChange={handleChange} type="text" placeholder='Enter Your Name' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <input name='email' value={email} onChange={handleChange} type="email" placeholder='Enter Your Email' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <input name='password' value={password} onChange={handleChange} type="password" placeholder='Enter Your Password' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <input name='password2' value={password2} onChange={handleChange} type="password" placeholder='Confirm Your Password' className='border border-gray-400 w-full p-2 rounded-md placeholder:text-sm my-2' />
                    <button className='my-2 w-full bg-emerald-500 hover:bg-emerald-600 cursor-pointer rounded-md p-2 text-white font-bold'>Register</button>
                </form>
            </div>
        </div>
    )
}

export default Register
