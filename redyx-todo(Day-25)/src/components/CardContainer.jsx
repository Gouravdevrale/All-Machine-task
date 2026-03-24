import React from "react";
import Card from "./Card";
import { useSelector } from "react-redux";

const CardContainer = () => {

  const { allTodos } = useSelector((state) => state.todos)

  return (
    <div className="border border-gray-200 p-5 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {
        allTodos.map(todo => <Card key={todo._id} todo={todo} />)
      }

    </div>
  );
};

export default CardContainer;
