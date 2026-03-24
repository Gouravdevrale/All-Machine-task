import React, { useEffect } from "react";
import Card from "./Card";
import { useDispatch, useSelector } from "react-redux";
import { getTodos } from "../features/todos/todoSlice";


const CardContainer = () => {
 
  const{allTodos,isLoading,isError}=useSelector(state=>state.todos)
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(getTodos())
  },[])

    if(isError){
    return(
      <h1 className="text-center text-red-400 font-bold">Something went wrong</h1>
    )
  }
    if(isLoading){
    return(
      <h1 className="text-center text-blue-400 font-bold">Loading</h1>
    )
  }

  if(allTodos.length===0){
    return(
      <h1 className="text-center text-gray-400 font-bold">No Todos Yet</h1>
    )
  }



  return (
    <div className="border border-gray-200 p-5 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {
        allTodos.map(todo=><Card key={todo._id} todo={todo}/>)
      }
    </div>
  );
};

export default CardContainer;
