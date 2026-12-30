import './Card.css';
import { motion } from 'framer-motion';
import Heart from '../../../../../../assets/icons/heart_red.svg?react';
import Diamond from '../../../../../../assets/icons/diamond_orange.svg?react';
import Spade from '../../../../../../assets/icons/spade_black.svg?react';
import Club from '../../../../../../assets/icons/club_grey.svg?react';

const SUIT_MAP = {
  h: <Heart />,
  d: <Diamond />,
  s: <Spade />,
  c: <Club />,
};

const Card = ({ rank, suit, faceDown = false, faded = false }) => {
  return (
    <motion.div
      className={`card${faceDown ? ' face-down' : ''}${faded ? ' faded' : ''}`}
      layout
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      animate={{ opacity: faded ? 0.5 : 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.9 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {faceDown ? (
        <div className='card-back' />
      ) : (
        <div className='card-face' data-suit={suit}>
          <span className='card-rank'>{rank}</span>
          <span className='card-suit'>
            <div className='svg-wrapper'>{SUIT_MAP[suit]}</div>
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default Card;
