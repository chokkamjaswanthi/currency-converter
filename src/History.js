function History({ history }) {
  if (history.length === 0) {
    return <p>No history available</p>;
  }

  return (
    <div className="history-box">
      <h3>History</h3>
      {history.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}

export default History;