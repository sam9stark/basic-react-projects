/** @format */

function Time() {
  let time = new Date();
  return (
    <div>
      <p>
        This is the ccurrent time :{time.toLocaleDateString()} - {time.toLocaleTimeString()}
      </p>
      ;
    </div>
  );
}

export default Time;
