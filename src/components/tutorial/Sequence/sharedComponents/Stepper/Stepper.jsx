import './Stepper.css';
import ArrowLeft from '../../../../../assets/icons/arrow_left_circle.svg?react';
import ArrowRight from '../../../../../assets/icons/arrow_right_circle.svg?react';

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
    <div className='stepper-wrapper'>
      <div className='stepper'>
        <button onClick={handlePrev} disabled={isPrevDisabled}>
          <div className='svg-wrapper'>
            <ArrowLeft />
          </div>
        </button>
        <p>
          {sequenceStep + 1}/{maxSteps}
        </p>
        <button onClick={handleNext} disabled={isNextDisabled}>
          <div className='svg-wrapper'>
            <ArrowRight />
          </div>
        </button>
      </div>
    </div>
  );
};

export default Stepper;
