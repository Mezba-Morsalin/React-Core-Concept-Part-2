import { useState } from "react"

export default function Bowler () {
    const [ball, setBall] = useState(0);
    const [wicket, setWicket] = useState(0);
    const [noBall, setNoBall] = useState(0);
    const [over, setOver] = useState(0)

    const setBalls = () => {
        const seeBalls = ball + 1
        setBall(seeBalls);
        if (seeBalls % 6 === 0) {
            setOver(over + 1)
        }
    }
    const setWickets = () => {
        const seeWicket = wicket + 1;
        setWicket(seeWicket)
    }
    const setNoBalls = () => {
        const seeNoBalls = noBall + 1;
        setNoBall(seeNoBalls)
    }
    return (
        <div style={{
            boxShadow : "0 0 10px red",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <h1>Bowler Name : Mustafizur Rahman</h1>
            {
                ball > 6 && <h2>Overs : {over}</h2>
            }
            <h2>Balls : {ball}</h2>
            <h2>Wickets : {wicket}</h2>
            <h2>No Ball : {noBall}</h2>
            <button onClick={setBalls}>Balls</button>
            <button onClick={setWickets}>Wicket</button> 
            <button onClick={setNoBalls}>No Ball</button>
        </div>
    )
}