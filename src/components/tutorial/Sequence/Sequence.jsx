import HandRankingSequence from './HandRankingSequence/HandRankingSequence';
import './Sequence.css';

const Sequence = ({ mainProgress, setMainProgress }) => {
    return (
        <div className="tutorial-sequence">
            {mainProgress === 0 && <HandRankingSequence />}
        </div>
    );
}
 
export default Sequence;