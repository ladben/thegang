import './Tutorial.css';
import { useState } from "react";
import { appRoutes } from "../../constants/appRoutes";
import { tutorialConstants } from "../../constants/tutorialConstants";
import EmbelishedBorderLayout from "../EmbelishedBorderLayout/EmbelishedBorderLayout";
import { useLanguage } from "../../context/LanguageContext";
import MainSteps from "./MainSteps/MainSteps";
import Sequence from './Sequence/Sequence';

const { MAIN_STEPS } = tutorialConstants;
const MAIN_PROGRESS_MAP = [MAIN_STEPS.HAND_RANKINGS, MAIN_STEPS.ORDER, MAIN_STEPS.GAMEPLAY];

const Tutorial = () => {
    const { translate } = useLanguage();

    const [mainProgress, setMainProgress] = useState(0);
    const [startAtEnd, setStartAtEnd] = useState(false);

    const goToMainStep = (stepOrUpdater) => {
        const nextStep =
            typeof stepOrUpdater === 'function'
                ? stepOrUpdater(mainProgress)
                : stepOrUpdater;

        if (nextStep < 0 || nextStep >= MAIN_PROGRESS_MAP.length) return;

        setStartAtEnd(nextStep < mainProgress);
        setMainProgress(nextStep);
    };

    return (
        <EmbelishedBorderLayout
            className="tutorial-wrapper"
            returnLink={{ linkText: translate('back_to_homepage'), linkTarget: appRoutes.HOMEPAGE }}
        >
            <div className='tutorial-content'>
                <Sequence
                    mainProgress={mainProgress}
                    mainProgressName={MAIN_PROGRESS_MAP[mainProgress]}
                    goToMainStep={goToMainStep}
                    startAtEnd={startAtEnd}
                />
                <MainSteps
                    mainProgress={mainProgress}
                    MAIN_PROGRESS_MAP={MAIN_PROGRESS_MAP}
                    goToMainStep={goToMainStep}
                />
            </div>
        </EmbelishedBorderLayout>
    );
};

export default Tutorial;