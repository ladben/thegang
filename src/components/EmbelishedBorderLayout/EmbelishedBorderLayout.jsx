import GradientBorder from '../gradients/GradientBorder/GradientBorder';
import Embelishment from '../Embelishment/Embelishment';
import { useNavigate } from 'react-router-dom';

import './EmbelishedBorderLayout.css';

const EmbelishedBorderLayout = ({className, children, returnLink}) => {
    const navigate = useNavigate();
    const {linkText, linkTarget} = returnLink || {};

    return (
        <div className={className}>
            <GradientBorder
                colorVariant={'linearGoldenO80'}
                coverColor={'var(--color-dark)'}
                borderWidth={4}
                borderRadius={16}
            >
                <div className='embelished-border-body'>
                    <div className='corners'>
                        <Embelishment position={'topleft'} />
                        {linkText && linkTarget && <div className='embelished-border-return-link' onClick={() => navigate(linkTarget)}>{linkText}</div>}
                        <Embelishment position={'topright'} />
                    </div>
                    {children}
                    <div className='corners'>
                        <Embelishment position={'bottomleft'} />
                        <Embelishment position={'bottomright'} />
                    </div>
                </div>
            </GradientBorder>
        </div>
    );
}
 
export default EmbelishedBorderLayout;