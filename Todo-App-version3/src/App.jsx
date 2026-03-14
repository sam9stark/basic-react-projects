/** @format */

import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import TodoHeader from "./components/todo-header";
import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
import { useState } from "react";

function App() {
  let intialTodoItems = [
    // {
    //   item: "buy milk",
    //   date: new Date().toLocaleDateString(),
    // },
    // {
    //   item: "going to college",
    //   date: new Date().toLocaleDateString(),
    // },
  ];

  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`new Item Added ${itemName} Date : ${itemDueDate}`);
    const newTodoItems = [...todoItems, { item: itemName, date: itemDueDate }];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItems = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.item !== todoItemName);
    setTodoItems(newTodoItems);
    console.log(`item delted ${todoItemName}`);
  };

  return (
    <div>
      <div className="container text-center">
        <TodoHeader />
        <AddTodo onNewItem={handleNewItem} />
        {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
        <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItems} />
      </div>
    </div>
  );
}

export default App;
