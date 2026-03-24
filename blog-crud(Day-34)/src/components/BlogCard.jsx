import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editBlog, removeBlog } from '../features/blog/blogSlice'

const BlogCard = ({ user = null, blog }) => {

    const dispatch = useDispatch()


    return (
        <div className="my-4 p-4 rounded-md shadow-lg border border-gray-200">
            <h1 className='text-2xl my-2 font-semibold'>{blog?.title}</h1>
            <p className='text-gray-600 my-4'>{blog?.description}</p>
            <div className="flex items-center justify-between my-6">
                <p className="text-sm text-gray-400">Author : {blog?.author}</p>
                <p className="text-sm text-gray-400">Published At : {new Date(blog?.createdAt).toLocaleDateString('en-IN')}</p>
            </div>
            {
                user && (
                    <>
                        <div className="flex space-x-4">
                            <button onClick={() => dispatch(editBlog(blog))} className='px-2 py-1.5  rounded-md text-white bg-yellow-500 text-sm font-semibold cursor-pointer hover:bg-yellow-600'>Edit</button>
                            <button onClick={() => dispatch(removeBlog(blog._id))} className='px-2 py-1.5  rounded-md text-white bg-red-500 text-sm font-semibold cursor-pointer hover:bg-red-600'>Delete</button>
                        </div>
                    </>
                )
            }


        </div>
    )
}

export default BlogCard
