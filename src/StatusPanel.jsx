function StatusPanel({ status, onToggleStatus }) {
  return (
    <div className="panel">
      <p>Current Status: {status}</p>
      <button onClick={onToggleStatus}>
        Toggle Status
      </button>
    </div>
  );
}

export default StatusPanel;
