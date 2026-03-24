import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import BlogModal from '../components/BlogModal'
import { getBlogs } from '../features/blog/blogSlice'
import { toast } from 'react-toastify'
import Loader from '../components/Loader'


const Profile = () => {

    const { user } = useSelector(state => state.auth)
    const { blogs, isLoading, isError, isSuccess, message, edit } = useSelector(state => state.blogs)
    const myBlogs = blogs.filter(blog => blog.user === user._id.toString())

    const [modalOpen, setModalOpen] = useState(false)

    const handleModal = () => {
        setModalOpen(modalOpen ? false : true)
    }


    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {

        if (edit.isEdit) {
            handleModal()
        }

        dispatch(getBlogs())

        if (!user) {
            navigate("/login")
        }

        if (isError && message) {
            toast.error(message, { position: "top-center" })
        }

    }, [user, isError, message, edit])

    if (isLoading) {
        return (
            <Loader loadingMessage='Loading Your Blogs...' />
        )
    }

    return (
        <div className='min-h-[90vh] relative'>

            {
                modalOpen && (<BlogModal handleModal={handleModal} />)
            }

            <div className={modalOpen ? "p-8 blur-sm" : "p-8"}>
                <h1 className='text-xl font-semibold my-4'>Welcome ,  {user?.name}</h1>
                <div className="flex items-center justify-between">
                    <h1 className='text-2xl font-semibold my-4'>My Blogs</h1>
                    <button onClick={handleModal} className="bg-black p-1.5 px-3 cursor-pointer hover:bg-gray-600 rounded-md bg-black text-white font-bold">+ Add Blog</button>
                </div>
                {
                    myBlogs.length === 0 && (
                        <h1 className='text-xl font-bold text-gray-400 text-center my-12'>No Blogs Added Yet</h1>
                    )
                }
                <div className="my-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {
                        myBlogs?.map(blog => {
                            return (
                                <BlogCard key={blog._id} blog={blog} user={user} />
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Profile
