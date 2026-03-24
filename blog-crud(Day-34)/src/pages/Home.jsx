import React, { useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import BlogCard from '../components/BlogCard'
import { useSelector, useDispatch } from 'react-redux'
import Loader from '../components/Loader'
import { toast } from 'react-toastify'
import { getBlogs } from "../features/blog/blogSlice"

const Home = () => {

    const { blogs, isLoading, isError, message } = useSelector(state => state.blogs)
    const { user } = useSelector(state => state.auth)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {

        dispatch(getBlogs())

        if (!user) {
            navigate("/login")
        }

        if (isError && message) {
            toast.error(message, { position: "bottom-center" })
        }

    }, [isError, message, user])


    if (isLoading) {
        return (
            <Loader loadingMessage='Blogs Are Loading.. Please Wait...' />
        )
    }


    if (blogs.length === 0) {
        return (
            <h1 className="text-center my-12 font-bold text-3xl text-gray-400">No Blogs Yet..</h1>
        )
    }

    return (
        <div className='min-h-[90vh] p-8'>
            {
                blogs.map(blog => <BlogCard key={blog._id} blog={blog} />)
            }
        </div>
    )
}

export default Home
