import { useState } from "react";
import GameBoard from "../sharedComponents/GameBoard/GameBoard";
import Stepper from "../sharedComponents/Stepper/Stepper";

const STEP_MAP = [
  'cleanBoard',
  'dealHandCards',
  'dealTableCards',
  'checkFiveToHighestRank',
  'handRankingsExplanation',
];

const HandRankingSequence = ({mainProgress, mainProgressName, goToMainStep, startAtEnd}) => {
    const [sequenceStep, setSequenceStep] = useState(startAtEnd ? STEP_MAP.length - 1 : 0);

    return (
        <>
            <GameBoard />
            <div>A játék alapja a Texas Hold'em póker</div>
            <Stepper isFirstMainStep={true} sequenceStep={sequenceStep} setSequenceStep={setSequenceStep} maxSteps={STEP_MAP.length} goToMainStep={goToMainStep} />
        </>
    );
}
 
export default HandRankingSequence;