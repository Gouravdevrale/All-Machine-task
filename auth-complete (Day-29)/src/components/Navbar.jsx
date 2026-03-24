import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { logOutUser } from '../features/auth/authSlice'

const Navbar = () => {

    const { user } = useSelector(state => state.auth)

    const dispatch = useDispatch()

    const handleLogOut = () => {
        dispatch(logOutUser())
    }

    return (
        <nav className='flex items-center justify-between py-3.5 px-8 bg-green-500'>
            <Link to={"/"}><h1 className='text-lg font-bold'>Auth-App</h1></Link>
            <ul className='flex items-center space-x-4'>
                {
                    user ? (
                        <li>
                            <button onClick={handleLogOut} className='bg-red-600 p-2 text-sm text-white font-semibold rounded-md hover:bg-red-700 cursor-pointer'>Logout</button>
                        </li>

                    ) : (
                        <>
                            <li>
                                <Link to={"/register"} className='bg-emerald-600 p-2 text-sm text-white font-semibold rounded-md hover:bg-emerald-700 cursor-pointer' href="/register">Register</Link>
                            </li>
                            <li>
                                <Link to={"/login"} href='/login' className='bg-emerald-600 p-2 text-sm text-white font-semibold rounded-md hover:bg-emerald-700 cursor-pointer'>Login</Link>
                            </li>
                        </>
                    )
                }
            </ul>
        </nav>
    )
}

export default Navbar
