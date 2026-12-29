import './MainSteps.css';
import { useLanguage } from '../../../context/LanguageContext';
import Cards from '../../../assets/icons/cards_empty.svg?react';
import CardsFaded from '../../../assets/icons/cards_faded.svg?react';
import Order from '../../../assets/icons/order.svg?react';
import OrderFaded from '../../../assets/icons/order_faded.svg?react';
import Game from '../../../assets/icons/game.svg?react';
import GameFaded from '../../../assets/icons/game_faded.svg?react';
import { Fragment } from 'react';

const Step = ({mainProgressMap, stepNumber, isActive, setMainProgress}) => {
    const { translate } = useLanguage();

    return (
        <div className='step' active={isActive ? '' : null} onClick={() => setMainProgress(stepNumber)}>
            <div className='step-icon'>
                <div className='svg-wrapper'>
                    {stepNumber === 0 && (isActive ? <Cards /> : <CardsFaded />)}
                    {stepNumber === 1 && (isActive ? <Order /> : <OrderFaded />)}
                    {stepNumber === 2 && (isActive ? <Game /> : <GameFaded />)}
                </div>
            </div>
            <p>{stepNumber + 1}. {translate(`tutorial.${mainProgressMap[stepNumber]}`)}</p>
        </div>
    );
};

const MainSteps = ({mainProgress, setMainProgress, mainProgressMap}) => {
    return (
        <div className="main-steps">
            {mainProgressMap.map((step, index) => {
                return (
                    <Fragment key={`step-fragment-${index}`}>
                        {index !== 0 && <div className='step-divider' />}
                        <Step mainProgressMap={mainProgressMap} stepNumber={index} isActive={index === mainProgress} setMainProgress={setMainProgress} />
                    </Fragment>
                );
            })}
        </div>
    );
}
 
export default MainSteps;