import './GameBoard.css';
import { motion, AnimatePresence } from 'framer-motion';
import CardRow from './CardRow/CardRow';

const GameBoard = ({ config }) => {
  const rows = config?.rows ?? [];

  return (
    <motion.div
      className='game-board'
      layout
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      <AnimatePresence mode='popLayout'>
        {rows.map((row) => (
          <CardRow key={row.id} row={row} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default GameBoard;
