/** @format */
import styles from "./input.module.css";
const Input = ({inpVal}) => {
  return (
    <>
      <input type="text" className={styles.inp} value={inpVal} readOnly />
    </>
  );
};
export default Input;
