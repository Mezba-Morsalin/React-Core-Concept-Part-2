import { useState } from "react"

export default function BatsmanRun () {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const [fours, setFours] = useState(0);

    const set1Runs = () => {
        const see1Runs = runs + 1;
        setRuns(see1Runs)
    }
    const set4Runs = () => {
       const see4Runs = runs + 4;
       const seeFours = fours + 1;
       setFours(seeFours)
       setRuns(see4Runs);
    }
    const set6Runs = () => {
        const see6Runs = runs + 6;
        const seeSixes = sixes + 1;
        setSixes(seeSixes)
        setRuns(see6Runs)
    }
    return (
        <div style={{
            boxShadow : "0 0 10px blue",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <h1>Batsman Name : Shakib Al Hasan</h1>
           <h2>Sixes {sixes}</h2>
           <h2>Fours {fours}</h2>
            {
                runs > 50 && <h2>Shakib Score : 50</h2>
            }
            {
                runs > 100 && <h2>Shakib Score : 100</h2>
            }
            <h2>Score : {runs}</h2>
            <button onClick={set1Runs}>Score 1</button>
            <button onClick={set4Runs}>Score 4</button>
            <button onClick={set6Runs}>Score 6</button>
        </div>
    )
}