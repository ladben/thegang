import './Tutorial.css';
import { useState } from "react";
import { appRoutes } from "../../constants/appRoutes";
import { tutorialConstants } from "../../constants/tutorialConstants";
import EmbelishedBorderLayout from "../EmbelishedBorderLayout/EmbelishedBorderLayout";
import { useLanguage } from "../../context/LanguageContext";
import MainSteps from "./MainSteps/MainSteps";
import Sequence from './Sequence/Sequence';


const Tutorial = () => {
    const { translate } = useLanguage();
    const [mainProgress, setMainProgress] = useState(0);

    const { MAIN_STEPS } = tutorialConstants;
    const mainProgressMap = [MAIN_STEPS.HAND_RANKINGS, MAIN_STEPS.ORDER, MAIN_STEPS.GAMEPLAY];

    return (
        <EmbelishedBorderLayout className="tutorial-wrapper" returnLink={{linkText: translate('back_to_homepage'), linkTarget: appRoutes.HOMEPAGE}}>
            <div className='tutorial-content'>
                <Sequence mainProgress={mainProgress} setMainProgress={setMainProgress} />
                <MainSteps mainProgress={mainProgress} setMainProgress={setMainProgress} mainProgressMap={mainProgressMap} />
            </div>
        </EmbelishedBorderLayout>
    );
}
 
export default Tutorial;