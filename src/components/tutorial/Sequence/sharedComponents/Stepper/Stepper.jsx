import './Stepper.css';

const Stepper = ({ sequenceStep, setSequenceStep, maxSteps, goToMainStep }) => {
    const handlePrev = () => {
        if (sequenceStep > 0) {
            setSequenceStep((prev) => prev - 1);
        }
    }
    const handleNext = () => {
        if (sequenceStep < maxSteps) {
            setSequenceStep((prev) => prev + 1);
        }
    }
    return (
        <div className="stepper">
            <div onClick={() => {handlePrev()}}>ELŐZŐ</div>
            <p>{sequenceStep}/{maxSteps}</p>
            <div onClick={() => {handleNext()}}>KÖVETKEZŐ</div>
        </div>
    );
}
 
export default Stepper;