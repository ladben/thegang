import { useState } from 'react';
import Stepper from '../sharedComponents/Stepper/Stepper';
import Text from '../sharedComponents/Text/Text';
import { useLanguage } from '../../../../context/LanguageContext';

const STEP_MAP = [
  'beginningText',
  'goalOfGame',
  'flowOfGame',
  'movingTokens',
  'showDown',
  'endOfGame',
];

const GameplaySequence = ({ goToMainStep, startAtEnd }) => {
  const [sequenceStep, setSequenceStep] = useState(
    startAtEnd ? STEP_MAP.length - 1 : 0,
  );
  const { getTutorial } = useLanguage();

  const stepContent = getTutorial(`gameplayStep.${sequenceStep}`);

  return (
    <>
      <Text stepContent={stepContent} scrollResetKey={sequenceStep} />
      <Stepper
        isLastMainStep={true}
        sequenceStep={sequenceStep}
        setSequenceStep={setSequenceStep}
        maxSteps={STEP_MAP.length}
        goToMainStep={goToMainStep}
      />
    </>
  );
};

export default GameplaySequence;
