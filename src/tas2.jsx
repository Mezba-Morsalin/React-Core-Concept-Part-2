import { useState } from "react";

export default function ShowHideText () {
    const [showText, setText] = useState(false);
    const setAllText = () => {
        setText(!showText)
    };
    return (
        <div style={{
            boxShadow : "0 0 10px skyBlue",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <button onClick={setAllText}>{
                showText ? "Hide Text" :"Show Text"
                }</button>
                {
                    showText && <p>Hello, React Learner!</p>
                }
        </div>
    )
}