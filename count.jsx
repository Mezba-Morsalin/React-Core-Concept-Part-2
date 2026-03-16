import { useState } from "react"

export default function Count () {
    const [count , seeState] = useState(0);

    const SetCount = () => {
        const newCount = count + 1;
        seeState(newCount)
    }
    return (
        <div style={{
            boxShadow : "0 0 10px yellow",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <h2>Click Count : {count}</h2>
            <button onClick={SetCount}>CLick Here To See Count</button>
        </div>
    )
}