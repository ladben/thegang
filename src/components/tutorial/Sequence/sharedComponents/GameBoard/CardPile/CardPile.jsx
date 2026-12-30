import './CardPile.css';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../Card/Card';

const GAP_MAP = {
  small: '4px',
  medium: '8px',
};

const CardPile = ({ pile }) => {
  const { rotation = 0, highlighted = false, cards = [], gap = 'small' } = pile;

  return (
    <motion.div
      className={`card-pile${highlighted ? ' highlighted' : ''}`}
      layout
      style={{ gap: GAP_MAP[gap] }}
      initial={{ opacity: 0, rotate: rotation }}
      animate={{ opacity: 1, rotate: rotation }}
      exit={{ opacity: 0, rotate: rotation }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <AnimatePresence mode='popLayout'>
        {cards.map((card) => (
          <Card
            key={card.id}
            rank={card.rank}
            suit={card.suit}
            faceDown={card.faceDown}
            faded={card.faded}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default CardPile;
