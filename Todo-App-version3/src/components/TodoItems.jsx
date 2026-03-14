/** @format */
import Items from "./items";

function TodoItems({ todoItems, onDeleteClick }) {
  return (
    <>
      <div className="container text-center">
        {todoItems.map((i) => (
          <Items
            key={i.item}
            item={i.item}
            date={i.date}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </div>
    </>
  );
}

export default TodoItems;
