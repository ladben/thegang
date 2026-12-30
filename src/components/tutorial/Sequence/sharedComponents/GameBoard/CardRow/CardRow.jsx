import './CardRow.css';
import { motion, AnimatePresence } from 'framer-motion';
import CardPile from '../CardPile/CardPile';
import Bigger from '../../../../../../assets/icons/separator_bigger.svg?react';
import Equal from '../../../../../../assets/icons/separator_equal.svg?react';

const GAP_MAP = {
  small: '4px',
  medium: '8px',
  big: '12px',
};

const SYMBOL_MAP = {
  bigger: <Bigger />,
  equal: <Equal />,
};

const CardRow = ({ row }) => {
  const {
    items = [],
    rowLayout = '',
    padding = '',
    hidden = false,
    gap = 'small',
  } = row;

  return (
    <motion.div
      className={'card-row' + ` ${rowLayout}`}
      layout
      aria-hidden={hidden || undefined}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 8 : 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      style={{
        padding,
        pointerEvents: hidden ? 'none' : undefined,
        gap: GAP_MAP[gap],
      }}
    >
      <AnimatePresence mode='popLayout'>
        {items.map((item) => {
          if (item.type === 'separator') {
            return (
              <motion.div
                key={item.id}
                className='card-row-separator'
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className='svg-wrapper'>{SYMBOL_MAP[item.symbol]}</div>
              </motion.div>
            );
          }

          return <CardPile key={item.id} pile={item} />;
        })}
      </AnimatePresence>
    </motion.div>
  );
};

export default CardRow;
