import './Sequence.css';
import HandRankingSequence from './HandRankingSequence/HandRankingSequence';
import { tutorialConstants } from '../../../constants/tutorialConstants';

const Sequence = ({ mainProgress, mainProgressName, goToMainStep, stepStartAtEnd }) => {
    const { MAIN_STEPS } = tutorialConstants;

    return (
        <div className="tutorial-sequence">
            {mainProgressName === MAIN_STEPS.HAND_RANKINGS && <HandRankingSequence mainProgress={mainProgress} mainProgressName={mainProgressName} goToMainStep={goToMainStep} startAtEnd={stepStartAtEnd[MAIN_STEPS.HAND_RANKINGS]} />}
        </div>
    );
}
 
export default Sequence;