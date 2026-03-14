/** @format */

import TodoItems from "./TodoItems";

function Items({ item, date, onDeleteClick }) {
  return (
    <div>
      <div className="row">
        <div className="col-6">{item}</div>
        <div className="col-4">{date} </div>
        <button
          type="button"
          className="col-2 btn btn-danger"
          onClick={() => {
            onDeleteClick(item);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Items;
