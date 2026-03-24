import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const todoSlice = createSlice({
    name: "todos",
    initialState:{
        isLoading:false,
        isSuccess:false,
        isError:false,
        allTodos: [],
        edit:{
            todo:{},
            isEdit: false
        }
    },
    reducers:{ 
        remove:(state,action)=>{
            return{
                ...state,
                allTodos: state.allTodos.filter(todo=>todo._id!==action.payload)
            }
        },
        edit:(state,action)=>{
            return{
                ...state,
                edit:{todo: action.payload, isEdit: true}
            }
        }
    },
   extraReducers: (builder)=>{

    builder
    .addCase(getTodos.pending, (state, action)=>{
        state.isLoading = true
    })
    .addCase(getTodos.fulfilled, (state, action)=>{
        state.isLoading=false
         state.isSuccess=true
         state.allTodos= action.payload
    })
    .addCase(getTodos.rejected, (state, action)=>{
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.allTodos =[]
    })
     .addCase(addTodos.pending, (state, action)=>{
        state.isLoading = true
    })
    .addCase(addTodos.fulfilled, (state, action)=>{
        state.isLoading=false
         state.isSuccess=true
         state.allTodos= [action.payload, ...state.allTodos]
    })
    .addCase(addTodos.rejected, (state, action)=>{
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.allTodos =[]
    })
   
     .addCase(removeTodos.pending, (state, action)=>{
        state.isLoading = true
    })
    .addCase(removeTodos.fulfilled, (state, action)=>{
        state.isLoading=false
         state.isSuccess=true
       
    })
     .addCase(removeTodos.rejected, (state, action)=>{
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.allTodos =[]
    })
   
     .addCase(updateTodos.pending, (state, action)=>{
        state.isLoading = true
    })
    .addCase(updateTodos.fulfilled, (state, action)=>{
        state.isLoading=false
         state.isSuccess=true
         state.allTodos= state.allTodos.map(todo=>todo._id===action.payload._id?action.payload:todo)
         state.edit = {todo:{}, isEdit:false}
       
    })
     .addCase(updateTodos.rejected, (state, action)=>{
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.allTodos =[]
    })
    

   }
})
export const{remove, edit} = todoSlice.actions

export default todoSlice.reducer

export const getTodos = createAsyncThunk("Fecth_Todo", async()=>{
    const response = await axios.get('/api/todo')
    return response.data
})

export const addTodos = createAsyncThunk("Add_Todo", async(formdata)=>{
    const response = await axios.post('/api/todo', formdata)
    return response.data
})

export const removeTodos = createAsyncThunk("Remove_Todo", async(id)=>{
    const response = await axios.delete('/api/todo/'+id)
    return response.data
})

export const updateTodos = createAsyncThunk("Update_Todo", async(formdata)=>{
    const response = await axios.put('/api/todo/'+formdata._id, formdata)
    return response.data
})
