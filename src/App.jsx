import { useState } from "react"
import "./App.css"

export default function App(){
    const [name, setName] = useState("");

    function handleChange(event){
        const value = event.target.value;
        setName(value);
    }
    return(
        <div>
            
                <div>
                    <input type="text" placeholder="Enter your name"
                     onChange={handleChange}/>
                     {name}
                </div>
            
        </div>
    )
}