import {  useState } from "react";

function Counter(){

    const [count, setCount] = useState(0);
    function handleCount(){
        setCount((count)=> count + 1);
    }
    console.log(count);
    


return (
    <>  
        <center>
        <h1>Counted values : {count} </h1>
        <button onClick = {handleCount}>Add</button>
        </center> 
        
    </>
)
}
export default Counter;