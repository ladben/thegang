import { useState } from "react";
import GameBoard from "../sharedComponents/GameBoard/GameBoard";
import Stepper from "../sharedComponents/Stepper/Stepper";

const STEP_MAP = [
  'beginningText',
  'goalOfGame',
  'flowOfGame',
  'movingTokens',
  'showDown',
  'endOfGame',
];

const GameplaySequence = ({mainProgress, mainProgressName, goToMainStep, startAtEnd}) => {
    const [sequenceStep, setSequenceStep] = useState(startAtEnd ? STEP_MAP.length - 1 : 0);

    return (
        <>
            <GameBoard />
            <div>A játék alapja a Texas Hold'em póker</div>
            <Stepper isLastMainStep={true} sequenceStep={sequenceStep} setSequenceStep={setSequenceStep} maxSteps={STEP_MAP.length} goToMainStep={goToMainStep} />
        </>
    );
}
 
export default GameplaySequence;