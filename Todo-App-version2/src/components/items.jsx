/** @format */

function Items({ item, date }) {
  return (
    <div>
      <div className="row">
        <div className="col-6">{item}</div>
        <div className="col-4">{date} </div>
        <button type="button" className="col-2 btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Items;
