import PropTypes from 'prop-types';

// Panel is a "controlled component" - its state is managed by parent (Accordion)
// It receives isActive and onShow as props
function Panel({ title, children, isActive, onShow }) {
  return (
    <div className={`panel ${isActive ? "active" : ""}`} onClick={onShow}>
      <div className="panel-header">
        <h3>{title}</h3>
        {isActive ? (
          <button onClick={onShow} className="btn btn-panel">
            Hide
          </button>
        ) : (
          <button onClick={onShow} className="btn btn-panel">
            Show
          </button>
        )}
      </div>
      
      {isActive && (
        <div className="panel-content">
          {children}
        </div>
      )}
    </div>
  );
}

Panel.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  isActive: PropTypes.bool.isRequired,
  onShow: PropTypes.func.isRequired
};

export default Panel;