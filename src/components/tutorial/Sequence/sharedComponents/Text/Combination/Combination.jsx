import { Fragment, useState } from 'react';
import './Combination.css';
import CombinationItem from './CombinationItem/CombinationItem';

const Combination = ({ combContent, setOverrideConfig }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openedIndex, setOpenedIndex] = useState(0);
  return (
    <div className='combination-wrapper'>
      {combContent.map((comb, index) => {
        return (
          <Fragment key={index}>
            <CombinationItem
              combConfig={comb}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              openedIndex={openedIndex}
              setOpenedIndex={setOpenedIndex}
              setOverrideConfig={setOverrideConfig}
              index={index}
            />
          </Fragment>
        );
      })}
    </div>
  );
};

export default Combination;
