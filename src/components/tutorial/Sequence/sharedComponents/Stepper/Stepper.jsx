import './Stepper.css';

const Stepper = ({
  sequenceStep,
  setSequenceStep,
  maxSteps,
  goToMainStep,
  clearOverrideConfig,
  isFirstMainStep = false,
  isLastMainStep = false,
}) => {
  const isPrevDisabled = isFirstMainStep && sequenceStep === 0;
  const isNextDisabled = isLastMainStep && sequenceStep === maxSteps - 1;

  const handlePrev = () => {
    clearOverrideConfig?.();
    if (sequenceStep > 0) {
      setSequenceStep((prev) => prev - 1);
    } else {
      goToMainStep((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    clearOverrideConfig?.();
    if (sequenceStep < maxSteps - 1) {
      setSequenceStep((prev) => prev + 1);
    } else {
      goToMainStep((prev) => prev + 1);
    }
  };

  return (
    <div className='stepper'>
      <button onClick={handlePrev} disabled={isPrevDisabled}>
        ELŐZŐ
      </button>
      <p>
        {sequenceStep + 1}/{maxSteps}
      </p>
      <button onClick={handleNext} disabled={isNextDisabled}>
        KÖVETKEZŐ
      </button>
    </div>
  );
};

export default Stepper;
