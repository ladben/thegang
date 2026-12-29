import HandRankingSequence from './HandRankingSequence/HandRankingSequence';
import './Sequence.css';

const Sequence = ({ activeStep }) => {
    return (
        <div className="tutorial-sequence">
            {activeStep === 0 && <HandRankingSequence />}
        </div>
    );
}
 
export default Sequence;