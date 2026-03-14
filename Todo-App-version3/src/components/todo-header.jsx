/** @format */
import styles from "./todo-header.module.css";

function TodoHeader() {
  return (
    <div className="header">
      <center>
        <h3 className={styles.todoHeading}>TODO React App</h3>
      </center>
    </div>
  );
}

export default TodoHeader;
