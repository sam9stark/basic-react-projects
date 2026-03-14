/** @format */

import AddTodo from "./components/AddTodo";
import Item1 from "./components/item1";
import Item2 from "./components/item2";
import TodoHeader from "./components/todo-header";
import "./App.css";

function App() {
  return (
    <div>
      <div class="container text-center">
        <TodoHeader />
        <AddTodo />
        <Item1 />
        <Item2 />
      </div>
    </div>
  );
}

export default App;
