/** @format */

import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import TodoHeader from "./components/todo-header";
import "./App.css";

function App() {
  let todoItems = [
    {
      item: "buy milk",
      date: new Date().toLocaleDateString(),
    },
    {
      item: "going to college",
      date: new Date().toLocaleDateString(),
    },
  ];
  return (
    <div>
      <div className="container text-center">
        <TodoHeader />
        <AddTodo />
        <TodoItems todoItems={todoItems} />
      </div>
    </div>
  );
}

export default App;
