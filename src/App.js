import React from "react";
import { createContext, useState } from "react";

import UseReducerComponen from "./components/UseReducerComponen";
import CustomHookComponent from "./components/CustomHookComponent";
import UseContextComponent from "./components1/UseContextComponent";
import UseReducerComponent from "./components1/UseReducerComponent";
import CallAnApiComponent from "./components1/CallAnApiComponent";

const Context = createContext(null);

export {Context};

function App() {

  const [theme, setTheme]=useState('light');
  const [count, setCount] = useState(0)


  return (
    <Context.Provider value={{
      theme:theme,
      setTheme:setTheme,
      count: count,
       setCount:setCount,
    }}>
     <CallAnApiComponent/>
    </Context.Provider>
  );
}

export default App;
