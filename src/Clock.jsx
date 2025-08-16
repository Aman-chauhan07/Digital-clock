import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return ()=> clearInterval(interval);
  }, []);

  function formatTime(date) {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const secound = date.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
     hours = hours % 12 || 12;
    return `${zero(hours)}:${zero(minutes)}:${zero(secound)} ${ampm}`;
  }

  function zero(num){
  return num < 10 ? "0" + num : num;
  }

  return (
    <div className="clock-container">
      <div className="clock">
        <span>{formatTime(time)}</span>
      </div>
    </div>
  );
}

export default Clock;

