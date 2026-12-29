import { useState } from "react";
import GameBoard from "../sharedComponents/GameBoard/GameBoard";
import Stepper from "../sharedComponents/Stepper/Stepper";

const HandRankingSequence = () => {
    const [sequenceStep, setSequenceStep] = useState(0);

    return (
        <>
            <GameBoard />
            <div>A játék alapja a Texas Hold'em póker</div>
            <Stepper sequenceStep={sequenceStep} setSequenceStep={setSequenceStep} maxSteps={5}/>
        </>
    );
}
 
export default HandRankingSequence;