import { useState } from 'react';
import GameBoard from '../sharedComponents/GameBoard/GameBoard';
import Stepper from '../sharedComponents/Stepper/Stepper';
import { configArr } from './sequenceConfig';
import Text from '../sharedComponents/Text/Text';
import { useLanguage } from '../../../../context/LanguageContext';

const STEP_MAP = [
  'cleanBoard',
  'dealHandCards',
  'dealTableCards',
  'checkFiveToHighestRank',
  'handRankingsExplanation',
];

const HandRankingSequence = ({ goToMainStep, startAtEnd }) => {
  const [sequenceStep, setSequenceStep] = useState(
    startAtEnd ? STEP_MAP.length - 1 : 0,
  );
  const [overrideConfig, setOverrideConfig] = useState(null);
  const { getTutorial } = useLanguage();

  const boardConfig = overrideConfig ?? configArr[sequenceStep];

  const stepContent = getTutorial(`handRankingStep.${sequenceStep}`);

  const clearOverrideConfig = () => {
    setOverrideConfig(null);
  };

  return (
    <>
      {boardConfig && Object.keys(boardConfig).length > 0 && (
        <GameBoard config={boardConfig} />
      )}
      <Text
        stepContent={stepContent}
        setOverrideConfig={setOverrideConfig}
        scrollResetKey={sequenceStep}
      />
      <Stepper
        isFirstMainStep={true}
        sequenceStep={sequenceStep}
        setSequenceStep={setSequenceStep}
        maxSteps={STEP_MAP.length}
        goToMainStep={goToMainStep}
        clearOverrideConfig={clearOverrideConfig}
      />
    </>
  );
};

export default HandRankingSequence;
