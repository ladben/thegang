import './MainSteps.css';
import { useLanguage } from '../../../context/LanguageContext';
import Cards from '../../../assets/icons/cards_empty.svg?react';
import CardsFaded from '../../../assets/icons/cards_faded.svg?react';
import Order from '../../../assets/icons/order.svg?react';
import OrderFaded from '../../../assets/icons/order_faded.svg?react';
import Game from '../../../assets/icons/game.svg?react';
import GameFaded from '../../../assets/icons/game_faded.svg?react';
import { Fragment, useEffect } from 'react';
import { tutorialConstants } from '../../../constants/tutorialConstants';

const Step = ({ stepName, stepNumber, isActive, goToMainStep }) => {
    const { translate } = useLanguage();
    const { MAIN_STEPS } = tutorialConstants;

    return (
        <div
            className='step'
            active={isActive ? '' : null}
            onClick={() => goToMainStep(stepNumber)}
        >
            <div className='step-icon'>
                <div className='svg-wrapper'>
                    {stepName === MAIN_STEPS.HAND_RANKINGS && (isActive ? <Cards /> : <CardsFaded />)}
                    {stepName === MAIN_STEPS.ORDER && (isActive ? <Order /> : <OrderFaded />)}
                    {stepName === MAIN_STEPS.GAMEPLAY && (isActive ? <Game /> : <GameFaded />)}
                </div>
            </div>
            <p>{stepNumber + 1}. {translate(`tutorial.${stepName}`)}</p>
        </div>
    );
};

const MainSteps = ({ mainProgress, MAIN_PROGRESS_MAP, goToMainStep }) => {
    return (
        <div className="main-steps">
            {MAIN_PROGRESS_MAP.map((step, index) => {
                return (
                    <Fragment key={`step-fragment-${index}`}>
                        {index !== 0 && <div className='step-divider' />}
                        <Step stepName={step} stepNumber={index} isActive={index === mainProgress} goToMainStep={goToMainStep} />
                    </Fragment>
                );
            })}
        </div>
    );
}
 
export default MainSteps;