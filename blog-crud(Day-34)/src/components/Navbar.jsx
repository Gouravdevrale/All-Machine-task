import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logOutUser } from '../features/auth/authSlice'

const Navbar = () => {

    const dispatch = useDispatch()

    const { user } = useSelector(state => state.auth)

    const navigate = useNavigate()

    const handleLogOut = () => {
        dispatch(logOutUser())
        navigate("/login")
    }

    return (
        <nav className='bg-black py-2.5 px-8 flex items-center justify-between'>
            <Link to={"/"}>
                <h1 className='text-white font-bold uppercase'>React Blog App</h1>
            </Link>
            <div className='flex items-center justify-center'>
                {
                    !user && (<> <Link to={"/login"} className='rounded-sm bg-white hover:bg-gray-300 cursor-pointer p-1 px-2 mx-2 text-sm font-semibold' href="/login">Login</Link>
                        <Link to={"/register"} className='rounded-sm bg-white hover:bg-gray-300 cursor-pointer p-1 px-2 mx-2 text-sm font-semibold' href="/login">Register</Link></>)
                }
                {
                    user && (<>
                        <Link to={"/profile"} className='rounded-sm bg-white hover:bg-gray-300 cursor-pointer p-1 px-2 mx-2 text-sm font-semibold' href="/login">My Profile</Link>
                        <button onClick={handleLogOut} className="mx-2 rounded-sm bg-red-500 hover:bg-red-600 px-2 p-1 text-sm font-semibold text-white">Logout</button>
                    </>)
                }
            </div>
        </nav>
    )
}

export default Navbar
