function QueueList({ queue, activeId, onSelect }) {
  return (
    <div className="queue-list card hover-lift">
      <h3>Up next</h3>
      <div className="queue-items">
        {queue.map((item) => (
          <button
            key={item.id}
            className={`queue-item ${item.id === activeId ? 'active' : ''}`}
            onClick={() => onSelect(item)}
          >
            <span>{item.title}</span>
            <span>{item.channel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QueueList;
