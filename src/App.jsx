import {useState} from "react";

const App = () => {

  const [isVisible,setIsVisible] = useState(true);

  return (
    <>
      <h1>{isVisible ? "Hello React!" : ""}</h1>
      <button onClick={()=> setIsVisible(false) } >Hide</button>
      <button onClick={()=> setIsVisible(true) } >Show</button>
    </>
  );
};
export default App;
