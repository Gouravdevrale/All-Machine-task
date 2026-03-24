import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const blogSlice = createSlice({
    name: 'blogs',
    initialState: {
        blogs: [],
        edit: {
            blog: {},
            isEdit: false,
        },
        isLoading: false,
        isSuccess: false,
        isError: false,
        message: ""
    },
    reducers: {
        editBlog: (state, action) => {
            return {
                ...state,
                edit: { blog: action.payload, isEdit: true }
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getBlogs.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(getBlogs.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.isError = false
                state.blogs = action.payload
            })
            .addCase(getBlogs.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(addBlog.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(addBlog.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.isError = false
                state.blogs = [...state.blogs, action.payload]
            })
            .addCase(addBlog.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(updateBlog.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(updateBlog.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.isError = false
                state.blogs = state.blogs.map(blog => blog._id === action.payload._id ? action.payload : blog),
                    state.edit = { blog: {}, isEdit: false }
            })
            .addCase(updateBlog.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(removeBlog.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(removeBlog.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.isError = false
                state.blogs = state.blogs.filter(blog => blog._id !== action.payload._id)
            })
            .addCase(removeBlog.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export const { editBlog } = blogSlice.actions
export default blogSlice.reducer

// GET BLOGS
export const getBlogs = createAsyncThunk("FETCH/BLOGS", async (_, thunkAPI) => {

    try {
        const response = await axios.get("/api/blogs")
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }

})


// ADD BLOG
export const addBlog = createAsyncThunk("ADD/BLOG", async (formData, thunkAPI) => {
    let token = thunkAPI.getState().auth.user.token
    try {

        let options = {
            headers: {
                authorization: `Bearer ${token}`
            }
        }

        const response = await axios.post("/api/blogs", formData, options)
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }
})

// UPDATE BLOG
export const updateBlog = createAsyncThunk("UPDATE/BLOG", async (formData, thunkAPI) => {
    let token = thunkAPI.getState().auth.user.token
    try {

        let options = {
            headers: {
                authorization: `Bearer ${token}`
            }
        }
        const response = await axios.put("/api/blogs/" + formData._id, formData, options)
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }
})

// REMOVE BLOG
export const removeBlog = createAsyncThunk("REMOVE/BLOG", async (id, thunkAPI) => {
    let token = thunkAPI.getState().auth.user.token
    try {

        let options = {
            headers: {
                authorization: `Bearer ${token}`
            }
        }
        const response = await axios.delete("/api/blogs/" + id, options)
        return response.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }
})