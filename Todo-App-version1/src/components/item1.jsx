/** @format */

function Item1() {
  let item = "Go to college";
  let date = "4/10/2023";

  return (
    <div>
      <div class="row">
        <div class="col-6">{item}</div>
        <div class="col-4">{date} </div>
        <button type="button" class="col-2 btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Item1;
