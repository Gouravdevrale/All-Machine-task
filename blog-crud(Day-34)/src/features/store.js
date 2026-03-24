import { configureStore } from "@reduxjs/toolkit";
import blogs from "./blog/blogSlice"
import auth from "./auth/authSlice"

const store = configureStore({
    reducer: { blogs, auth }
})

export default store