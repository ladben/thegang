import './Sequence.css';
import HandRankingSequence from './HandRankingSequence/HandRankingSequence';
import OrderSequence from './OrderSequence/OrderSequence';
import GameplaySequence from './GameplaySequence/GameplaySequence';
import { tutorialConstants } from '../../../constants/tutorialConstants';

const Sequence = ({ mainProgressName, goToMainStep, startAtEnd }) => {
    const { MAIN_STEPS } = tutorialConstants;

    return (
        <div className="tutorial-sequence">
            {mainProgressName === MAIN_STEPS.HAND_RANKINGS && <HandRankingSequence goToMainStep={goToMainStep} startAtEnd={startAtEnd} />}
            {mainProgressName === MAIN_STEPS.ORDER && <OrderSequence goToMainStep={goToMainStep} startAtEnd={startAtEnd} />}
            {mainProgressName === MAIN_STEPS.GAMEPLAY && <GameplaySequence goToMainStep={goToMainStep} startAtEnd={startAtEnd} />}
        </div>
    );
}
 
export default Sequence;