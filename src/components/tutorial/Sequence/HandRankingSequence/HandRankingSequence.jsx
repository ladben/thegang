import { useState } from 'react';
import GameBoard from '../sharedComponents/GameBoard/GameBoard';
import Stepper from '../sharedComponents/Stepper/Stepper';
import { configArr } from './sequenceConfig';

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

  const boardConfig = overrideConfig ?? configArr[sequenceStep];

  const clearOverrideConfig = () => {
    setOverrideConfig(null);
  };

  const newConfig = {
    rows: [
      {
        id: 'table-row',
        items: [
          {
            id: 'table-pile-1',
            type: 'pile',
            gap: 'medium',
            cards: [
              { id: 't1-1', rank: '4', suit: 'h' },
              { id: 't1-2', rank: '5', suit: 'h' },
              { id: 't1-3', rank: '6', suit: 'h' },
              { id: 't1-4', rank: '7', suit: 'h' },
              { id: 't1-5', rank: '8', suit: 'h' },
            ],
          },
        ],
      },
    ],
  };

  return (
    <>
      <GameBoard config={boardConfig} />
      <div
        onClick={() => {
          setOverrideConfig(newConfig);
        }}
      >
        A játék alapja a Texas Hold'em póker
      </div>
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
