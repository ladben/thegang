import './CombinationItem.css';
import ChipGolden from '../../../../../../../assets/icons/chip_golden.svg?react';
import ChipGrey from '../../../../../../../assets/icons/chip_grey.svg?react';

const CombinationItem = ({
  combConfig,
  activeIndex,
  setActiveIndex,
  openedIndex,
  setOpenedIndex,
  setOverrideConfig,
  index,
}) => {
  const { number, title, text, gameBoardOverride } = combConfig;

  const handleClick = () => {
    setActiveIndex(index);
    setOpenedIndex((prev) => {
      if (prev === index) {
        return -1;
      }

      return index;
    });
    setOverrideConfig?.(gameBoardOverride);
  };

  return (
    <div
      className='combination-item'
      onClick={handleClick}
      active={activeIndex === index ? '' : null}
      opened={openedIndex === index ? '' : null}
      closed={openedIndex !== index ? '' : null}
    >
      <div className='combination-name'>
        {!!number && (
          <div className='combination-rank'>
            <div className='svg-wrapper'>
              {activeIndex === index && <ChipGolden />}
              {activeIndex !== index && <ChipGrey />}
            </div>
            <p>{number}</p>
          </div>
        )}
        <p className='combination-title'>{title}</p>
        <div className='combination-arrow'></div>
      </div>
      <div className='combination-description'>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default CombinationItem;
