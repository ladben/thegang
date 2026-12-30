import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { useGame } from '../../../context/GameContext';
import LanguagePicker from './LanguagePicker/LanguagePicker';
import { appRoutes } from '../../../constants/appRoutes';
import Button from '../../Button/Button';
import HandRankingModal from '../../game/HandRankingModal/HandRankingModal';
import { buttonConstants } from '../../../constants/buttonConstants';

import './HomepageContent.css';
import HomepageHero from '../../../assets/graphics/Main_Icon.svg?react';

const HomepageContent = ({ isAnimating, isAnimated }) => {
  const { translate } = useLanguage();
  const { game, advanceRound } = useGame();
  const navigate = useNavigate();
  const [isHandRankingOpen, setIsHandRankingOpen] = useState(false);

  const { GAME, TUTORIAL } = appRoutes;

  return (
    <div className='homepage-content'>
      <div className='homepage-header'>
        <p className='homepage-subtitle'>The Cooperative Poker Game</p>
        <div className='homepage-title-outer-golden'>
          <div className='homepage-title-dark-border'>
            <p className='homepage-title'>The Gang</p>
          </div>
        </div>
      </div>
      <div className='homepage-graphics'>
        <HomepageHero />
      </div>
      <LanguagePicker />
      <div className='game-buttons'>
        <Button 
          type={buttonConstants.TYPE.AMBER}
          icon={buttonConstants.ICON.CARDS}
          style={{ aspectRatio: '1' }}
          gradient
          clickHandler={() => setIsHandRankingOpen((prev) => !prev)}
        />
        <Button
          type={buttonConstants.TYPE.GOLD}
          text={
            !isAnimating && !isAnimated
              ? translate(game.round === 0 ? 'start_game' : 'continue_game')
              : translate('loading')
          }
          clickHandler={() => {
            if (game.round === 0) {
              advanceRound();
            }
            navigate(GAME);
          }}
        />
        <Button 
          type={buttonConstants.TYPE.AMBER}
          icon={buttonConstants.ICON.HOW_TO}
          style={{ aspectRatio: '1' }}
          clickHandler={() => {
            navigate(TUTORIAL);
          }}
          gradient
        />
      </div>
      <HandRankingModal
        isOpen={isHandRankingOpen}
        toggleHandRanking={setIsHandRankingOpen}
      />
    </div>
  );
};

export default HomepageContent;
