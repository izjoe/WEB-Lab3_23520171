import PropTypes from 'prop-types';

// Card is a "wrapper component" that uses the 'children' pattern
// It provides consistent styling and structure for wrapped content
function Card({ children, title }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <hr className="card-divider" />
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired
};

export default Card;