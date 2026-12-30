import { Fragment } from 'react';
import './Text.css';
import ScrollBox from '../../../../ScrollBox/ScrollBox';
import Combination from './Combination/Combination';

const Text = ({ stepContent, setOverrideConfig }) => {
  console.log(stepContent);
  return (
    <div className='step-content'>
      <ScrollBox color='golden'>
        <div className='scrollable-step-content'>
          {stepContent.map((contentItem, index) => {
            return (
              <Fragment key={index}>
                {contentItem.type === 'description' && (
                  <div
                    className='step-description'
                    centered={contentItem.align === 'center' ? '' : null}
                  >
                    {contentItem.content.map((descItem, descIndex) => {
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
