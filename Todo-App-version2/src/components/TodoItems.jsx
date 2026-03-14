/** @format */
import Items from "./items";

function TodoItems({ todoItems }) {
  return (
    <>
      <div className="container text-center">
        {todoItems.map((i) => (
          <Items key={i.item} item={i.item} date={i.date} />
        ))}
      </div>
    </>
  );
}

export default TodoItems;
