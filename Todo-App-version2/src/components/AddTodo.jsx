/** @format */

function AddTodo() {
  return (
    <div>
      <div className="row">
        <div className="col-6">
          <input type="text" placeholder="Enter your Items" />
        </div>
        <div className="col-4">
          <input type="date" />
        </div>
        <button type="button" className="col-2 btn btn-success">
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
