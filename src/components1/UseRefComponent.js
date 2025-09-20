import React, { useRef } from "react";

export default function UseRefComponent() {

    const inputElement = useRef(null);
    const focusHandler = ()=>{
            inputElement.current.focus();
    }
  return (
    <div >
      welcome to use ref hook
      <br />
      <input ref={inputElement}/>
      <br />
      <button onClick={focusHandler}>focus</button>
    </div>
  );
}
