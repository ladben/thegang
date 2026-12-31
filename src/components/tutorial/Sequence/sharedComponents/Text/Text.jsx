import { Fragment } from 'react';
import './Text.css';
import ScrollBox from '../../../../ScrollBox/ScrollBox';
import Combination from './Combination/Combination';
import AlarmsAndGoldbars from '../../../../../assets/graphics/Alarms_and_goldbars.svg?react';

const Text = ({ stepContent, setOverrideConfig, scrollResetKey }) => {
  return (
    <div className='step-content'>
      <ScrollBox color='golden' resetKey={scrollResetKey}>
        <div className='scrollable-step-content'>
          {stepContent.map((contentItem, index) => {
            return (
              <Fragment key={index}>
                {contentItem.type === 'title' && (
                  <div className='step-title'>{contentItem.content}</div>
                )}
                {contentItem.type === 'description' && (
                  <div
                    className='step-description'
                    centered={contentItem.align === 'center' ? '' : null}
                  >
                    {contentItem.content.map((descItem, descIndex) => {
                      if (descItem === 'GRAPHIC_ALARMS_AND_GOLDBARS') {
                        return (
                          <div className='svg-wrapper'>
                            <AlarmsAndGoldbars />
                          </div>
                        );
                      }
                      return (
                        <p
                          key={descIndex}
                          dangerouslySetInnerHTML={{ __html: descItem }}
                        />
                      );
                    })}
                  </div>
                )}
                {contentItem.type === 'combination' && (
                  <Combination
                    combContent={contentItem.content}
                    setOverrideConfig={setOverrideConfig}
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      </ScrollBox>
    </div>
  );
};

export default Text;
