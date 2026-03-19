const ImcBarChart = ({ classifications, currentClass }) => {
  return (
    <div className="bar-chart">
      <div className="bar-segments">
        {classifications.map((c) => (
          <div
            key={c.id}
            className="bar-segment"
            style={{ backgroundColor: c.color }}
          >
            {currentClass.id === c.id && <div className="bar-indicator"></div>}
          </div>
        ))}
      </div>
      <div className="bar-labels">
        {classifications.map((c) => (
          <div key={c.id} className="bar-label">
            {c.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImcBarChart;
