function AddTodo()
{
    return <div>
         <div class="row">
          <div class="col-6">
            <input type="text" placeholder="Enter your Items" />
          </div>
          <div class="col-4">
            <input type="date" />
          </div>
          <button type="button" class="col-2 btn btn-success">
            Add
          </button>
        </div>
    </div>
}

export default AddTodo;