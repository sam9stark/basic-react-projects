/** @format */

import { useState } from "react";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setdueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setdueDate(event.target.value);
  };

  const handleAddButtonClicked = () => {
    onNewItem(todoName, dueDate);
    setTodoName("");
    setdueDate("");
  };

  return (
    <div>
      <div className="row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter your Items"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col-4">
          <input type="date" value={dueDate} onChange={handleDateChange} />
        </div>
        <button
          type="button"
          className="col-2 btn btn-success"
          onClick={handleAddButtonClicked}
          disabled={!todoName || !dueDate} // Button is disabled if either is empty
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
