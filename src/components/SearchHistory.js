import React from 'react';

export default function SearchHistory({ history, onSelect, onDelete, onToggleFavorite }) {
  if (!history.length) return null;

  return (
    <div className="history">
      <h3>Recent Searches</h3>
      <ul>
        {history.map((item) => (
          <li key={item._id}>
            <button className="history-city" onClick={() => onSelect(item.city)}>
              {item.isFavorite ? '⭐' : '🕐'} {item.city}
            </button>
            <div className="history-actions">
              <button
                title={item.isFavorite ? 'Unfavorite' : 'Favorite'}
                onClick={() => onToggleFavorite(item._id)}
              >
                {item.isFavorite ? '★' : '☆'}
              </button>
              <button title="Remove" onClick={() => onDelete(item._id)}>✕</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
