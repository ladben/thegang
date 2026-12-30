import EmbelishedBorderLayout from '../EmbelishedBorderLayout/EmbelishedBorderLayout';
import HomepageContent from './HomepageContent/HomepageContent';

import './Homepage.css';

const Homepage = ({ isAnimating, isAnimated }) => {
  return (
    <EmbelishedBorderLayout className="hp-wrapper">
      <HomepageContent isAnimating={isAnimating} isAnimated={isAnimated} />
    </EmbelishedBorderLayout>
  );
};

export default Homepage;