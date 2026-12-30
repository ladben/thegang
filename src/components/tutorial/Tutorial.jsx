import './Tutorial.css';
import { useCallback, useState } from "react";
import { appRoutes } from "../../constants/appRoutes";
import { tutorialConstants } from "../../constants/tutorialConstants";
import EmbelishedBorderLayout from "../EmbelishedBorderLayout/EmbelishedBorderLayout";
import { useLanguage } from "../../context/LanguageContext";
import MainSteps from "./MainSteps/MainSteps";
import Sequence from './Sequence/Sequence';

const { MAIN_STEPS } = tutorialConstants;
const MAIN_PROGRESS_MAP = [MAIN_STEPS.HAND_RANKINGS, MAIN_STEPS.ORDER, MAIN_STEPS.GAMEPLAY];

const buildStepStartAtEnd = (activeStep) =>
    Object.fromEntries(
        MAIN_PROGRESS_MAP.map((step, index) => [step, index < activeStep])
    );

const Tutorial = () => {
    const { translate } = useLanguage();

    const [mainProgress, setMainProgress] = useState(0);
    const [stepStartAtEnd, setStepStartAtEnd] = useState(() => buildStepStartAtEnd(0));

    const goToMainStep = (stepOrUpdater) => {
        setMainProgress((prev) => {
            const nextStep = typeof stepOrUpdater === 'function' ? stepOrUpdater(prev) : stepOrUpdater;
            if (nextStep < 0 || nextStep >= MAIN_PROGRESS_MAP.length) return prev;
            setStepStartAtEnd(buildStepStartAtEnd(nextStep));
            return nextStep;
        });
    };

    return (
        <EmbelishedBorderLayout className="tutorial-wrapper" returnLink={{linkText: translate('back_to_homepage'), linkTarget: appRoutes.HOMEPAGE}}>
            <div className='tutorial-content'>
                <Sequence mainProgress={mainProgress} mainProgressName={MAIN_PROGRESS_MAP[mainProgress]} goToMainStep={goToMainStep} stepStartAtEnd={stepStartAtEnd} />
                <MainSteps mainProgress={mainProgress} MAIN_PROGRESS_MAP={MAIN_PROGRESS_MAP} goToMainStep={goToMainStep} />
            </div>
        </EmbelishedBorderLayout>
    );
}
 
export default Tutorial;