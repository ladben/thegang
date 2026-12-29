import './Tutorial.css';
import { useState } from "react";
import { appRoutes } from "../../constants/appRoutes";
import EmbelishedBorderLayout from "../EmbelishedBorderLayout/EmbelishedBorderLayout";
import { useLanguage } from "../../context/LanguageContext";
import MainSteps from "./MainSteps/MainSteps";


const Tutorial = () => {
    const { translate } = useLanguage();
    const [mainProgress, setMainProgress] = useState(0);

    const mainProgressMap = ['handrankings', 'order', 'gameplay'];

    return (
        <EmbelishedBorderLayout className="tutorial-wrapper" returnLink={{linkText: translate('back_to_homepage'), linkTarget: appRoutes.HOMEPAGE}}>
            <div className='tutorial-content'>
                <div style={{color: 'white', flex: '1'}}>MAIN STUFF</div>
                <MainSteps mainProgress={mainProgress} setMainProgress={setMainProgress} mainProgressMap={mainProgressMap} />
            </div>
        </EmbelishedBorderLayout>
    );
}
 
export default Tutorial;