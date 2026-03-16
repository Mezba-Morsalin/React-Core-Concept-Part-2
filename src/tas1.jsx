import { useState } from "react"

export default function Counter () {
    const [count, setCount] = useState(0);
    const increase = () => {
        const newCount = count + 1;
        setCount(newCount)
    }
    const decrease = () => {
        const newCOunt = count - 1;
        setCount(newCOunt)
    }
    return (
        <div style={{
            boxShadow : "0 0 10px yellow",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
                <h2>Increase & Decrease Count : {count}</h2>
                <button onClick={increase}>Increase</button>
                <button onClick={decrease}>Decrease</button>
        </div>
    )
}