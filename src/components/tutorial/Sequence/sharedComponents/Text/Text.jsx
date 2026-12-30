import { Fragment } from 'react';
import './Text.css';
import ScrollBox from '../../../../ScrollBox/ScrollBox';

const Text = ({ stepContent }) => {
  return (
    <div className='step-content'>
      <ScrollBox color='golden'>
        {stepContent.map((contentItem, index) => {
          return (
            <Fragment key={index}>
              {contentItem.type === 'description' && (
                <div className='step-description'>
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
            </Fragment>
          );
        })}
      </ScrollBox>
    </div>
  );
};

export default Text;
