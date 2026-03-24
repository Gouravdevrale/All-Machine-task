import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addBlog, updateBlog } from '../features/blog/blogSlice'
import { toast } from 'react-toastify'

const BlogModal = ({ handleModal }) => {

    const { isLoading, isSuccess, isError, message, edit } = useSelector(state => state.blogs)


    const dispatch = useDispatch()

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        author: "",
        isPublished: false
    })

    const { title, description, author, isPublished } = formData

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        !edit.isEdit ?
            dispatch(addBlog(formData)) :
            dispatch(updateBlog({ ...formData, _id: edit.blog._id }))

        if (isSuccess) {
            handleModal()
        }
    }


    useEffect(() => {
        setFormData(edit.blog)
        if (isError && message) {
            toast.error(message, { position: "top-center" })
        }
    }, [isError, message, edit])

    return (
        <div className="absolute p-4 bg-white rounded-md border border-gray-100 shadow-xl z-40 min-h-[50vh] w-[90%] left-5 md:left-10 top-10">
            <h1>Write Your Blog</h1>
            <form onSubmit={handleSubmit} className='flex flex-col w-full'>
                <input name='title' value={title} onChange={handleChange} required className='border border-gray-300 rounded-md p-2 my-2' type="text" placeholder='Enter Blog Title' />
                <textarea name='description' value={description} onChange={handleChange} required className='border border-gray-300 rounded-md p-2 my-2' placeholder='Your Blog..'></textarea>
                <input name='author' value={author} onChange={handleChange} required className='border border-gray-300 rounded-md p-2 my-2' type="text" placeholder='Enter Author Name' />
                <select name='isPublished' value={isPublished} onChange={handleChange} className='border border-gray-300 rounded-md p-2 my-2'>
                    <option value="true">Published</option>
                    <option value="false">UnPublished</option>
                </select>
                <button type='submit' disabled={isLoading} className='bg-green-500 hover:bg-green-600 p-2 rounded-md text-white font-bold hover cursor-pointer mt-4'>{isLoading ? "Saving Blog" : "Submit"}</button>
            </form>
            <button onClick={handleModal} className='bg-red-500 hover:bg-red-600 w-full p-2 rounded-md text-white font-bold hover cursor-pointer mt-4'>Cancel</button>
        </div>
    )
}

export default BlogModal
